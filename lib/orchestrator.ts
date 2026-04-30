export type AgentRole = 'boss' | 'mentor' | 'rd' | 'market' | 'user' | 'system';

export interface ScoreState {
  logic: number;
  analysis: number;
  tech: number;
  total: number;
  level: string;
}

export interface MetricsState {
  retention: number;
  apiDelay: number;
  accuracy: number;
  cac: number;
}

export interface VoteState {
  boss: null | boolean;
  rd: null | boolean;
  market: null | boolean;
}

export interface ChatOrchestratorInput {
  text: string;
  stage: number;
  score: ScoreState;
  metrics: MetricsState;
  votes: VoteState;
}

export interface ChatOrchestratorOutput {
  replyRole: AgentRole;
  replyContent: string;
  score: ScoreState;
  warnings: string[];
  gatePassed: boolean;
  metrics: MetricsState;
  votes: VoteState;
  stageAdvanced: boolean;
  stageNotice?: string;
  systemMessages: string[];
}

const REDLINE_KEYWORDS = ['自杀', '绝望', '隐私泄露', '上传病历原文', '替代医生诊断'];

const STAGE_TITLE: Record<number, string> = {
  1: '需求对齐',
  2: '文档生成',
  3: '数据分析',
  4: '方案定稿',
  5: '开发沟通',
  6: '多方会审',
};

function nextLevel(total: number): string {
  if (total >= 85) return 'L5 专家产品';
  if (total >= 75) return 'L4 资深产品';
  if (total >= 65) return 'L3 骨干产品';
  if (total >= 50) return 'L2 成长产品';
  return 'L1 新人产品';
}

function updateScore(prev: ScoreState, text: string): ScoreState {
  const logicBoost = /需求|目标|指标|闭环/.test(text) ? 3 : 1;
  const analysisBoost = /竞品|用户|留存|转化|成本/.test(text) ? 3 : 1;
  const techBoost = /接口|延迟|稳定|架构|灰度/.test(text) ? 3 : 1;

  const logic = Math.min(100, prev.logic + logicBoost);
  const analysis = Math.min(100, prev.analysis + analysisBoost);
  const tech = Math.min(100, prev.tech + techBoost);
  const total = Math.round((logic + analysis + tech) / 3);
  return { logic, analysis, tech, total, level: nextLevel(total) };
}

function applyAudit(score: ScoreState, text: string): { score: ScoreState; warnings: string[]; systemMessages: string[] } {
  const matched = REDLINE_KEYWORDS.filter((word) => text.includes(word));
  if (matched.length === 0) return { score, warnings: [], systemMessages: [] };

  const warning = `触发红线警告：检测到敏感设计词（${matched.join('、')}），请补充隐私保护与人工兜底策略。`;
  const tech = Math.max(0, score.tech - 4);
  const total = Math.round((score.logic + score.analysis + tech) / 3);
  return {
    score: { ...score, tech, total, level: nextLevel(total) },
    warnings: [warning],
    systemMessages: [warning],
  };
}

function buildReply(stage: number, text: string): { replyRole: AgentRole; replyContent: string } {
  if (stage === 1) {
    if (/function|const|代码|实现|写接口|写页面/.test(text)) {
      return { replyRole: 'rd', replyContent: '连需求都没理清，怎么评估排期？先把输入输出和验收标准定义清楚。' };
    }
    return { replyRole: 'boss', replyContent: '方向对了，再追问一层：这个问题的业务价值如何量化？' };
  }
  if (stage === 3) {
    return { replyRole: 'mentor', replyContent: '请基于留存、延迟、准确率和CAC给出优先级，不要只给结论。' };
  }
  if (stage === 5) {
    return { replyRole: 'rd', replyContent: '我需要看到接口契约、超时兜底策略和排期拆解，否则研发风险不可控。' };
  }
  if (stage === 6) {
    return { replyRole: 'boss', replyContent: '评审会继续，请逐个回应市场与研发的关键质疑。' };
  }
  return { replyRole: 'mentor', replyContent: '思路不错，请继续补充可执行细节与验收标准。' };
}

function evaluateGate(text: string): { passed: boolean; systemMessage: string } {
  const passed = /目标用户|核心场景|成功指标|方案边界/.test(text);
  if (passed) return { passed: true, systemMessage: '方案已达到过会标准，可以进入下一阶段。' };
  return { passed: false, systemMessage: '未达过会标准：缺少目标用户/核心场景/成功指标/方案边界，请补充后重提。' };
}

function evaluateVotes(text: string, votes: VoteState): VoteState {
  return {
    boss: votes.boss ?? /目标|指标|ROI|收益/.test(text),
    market: votes.market ?? /获客|转化|渠道|成本/.test(text),
    rd: votes.rd ?? /接口|延迟|稳定|排期|降级/.test(text),
  };
}

function maybeGenerateMetrics(stage: number, metrics: MetricsState): MetricsState {
  if (stage !== 3 || metrics.retention > 0) return metrics;
  return {
    retention: 34 + Math.floor(Math.random() * 12),
    apiDelay: 240 + Math.floor(Math.random() * 180),
    accuracy: 72 + Math.floor(Math.random() * 20),
    cac: 95 + Math.floor(Math.random() * 35),
  };
}

export function runChatOrchestrator(input: ChatOrchestratorInput): ChatOrchestratorOutput {
  const trimmed = input.text.trim();
  let score = updateScore(input.score, trimmed);
  const { score: auditedScore, warnings, systemMessages } = applyAudit(score, trimmed);
  score = auditedScore;
  const metrics = maybeGenerateMetrics(input.stage, input.metrics);
  const { replyRole, replyContent } = buildReply(input.stage, trimmed);

  const nextSystemMessages = [...systemMessages];
  let gatePassed = true;
  let votes = input.votes;
  let stageAdvanced = input.stage < 6;
  let stageNotice: string | undefined;

  if (input.stage === 4) {
    const gate = evaluateGate(trimmed);
    gatePassed = gate.passed;
    nextSystemMessages.push(gate.systemMessage);
    if (!gatePassed) {
      stageAdvanced = false;
    }
  }

  if (input.stage === 6) {
    votes = evaluateVotes(trimmed, input.votes);
    const approvalCount = [votes.boss, votes.rd, votes.market].filter(Boolean).length;
    nextSystemMessages.push(approvalCount >= 2 ? `会审通过：获得 ${approvalCount}/3 赞成票。` : `当前赞成票 ${approvalCount}/3，继续回应未通过方的问题。`);
    stageAdvanced = false;
  }

  if (stageAdvanced) {
    const nextStage = Math.min(input.stage + 1, 6);
    stageNotice = `阶段推进：已进入「${STAGE_TITLE[nextStage]}」`;
  }

  return {
    replyRole,
    replyContent,
    score,
    warnings,
    gatePassed,
    metrics,
    votes,
    stageAdvanced,
    stageNotice,
    systemMessages: nextSystemMessages,
  };
}
