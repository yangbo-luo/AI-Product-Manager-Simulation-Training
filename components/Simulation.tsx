'use client';

import { useState, useRef, useEffect } from 'react';
import { IndustryProject } from '@/lib/industries';
import type { MetricsState, ScoreState, VoteState, ChatOrchestratorOutput } from '@/lib/orchestrator';

interface SimulationProps {
  industry: IndustryProject;
  onBack: () => void;
}

type AgentRole = 'boss' | 'mentor' | 'rd' | 'market' | 'user' | 'system';

interface Message {
  id: number;
  role: AgentRole;
  speaker: string;
  content: string;
  timestamp: Date;
}

interface StageConfig {
  id: number;
  tab: string;
  title: string;
  loop: string;
  mainAgent: AgentRole;
}

const STAGES: StageConfig[] = [
  { id: 1, tab: '1 需求对齐', title: '需求对齐', loop: 'Challenge Loop', mainAgent: 'boss' },
  { id: 2, tab: '2 文档生成', title: '文档生成', loop: 'Drafting Loop', mainAgent: 'mentor' },
  { id: 3, tab: '3 数据分析', title: '数据分析', loop: 'Drafting Loop', mainAgent: 'mentor' },
  { id: 4, tab: '4 方案定稿', title: '方案定稿', loop: 'Drafting Loop', mainAgent: 'boss' },
  { id: 5, tab: '5 开发沟通', title: '开发沟通', loop: 'Drafting Loop', mainAgent: 'rd' },
  { id: 6, tab: '6 多方会审', title: '多方会审', loop: 'Stakeholder Loop', mainAgent: 'boss' },
];

const ROLE_NAME: Record<AgentRole, string> = {
  boss: '老板',
  mentor: '李经理',
  rd: '研发经理',
  market: '市场经理',
  user: '我',
  system: '系统',
};

export default function Simulation({ industry, onBack }: SimulationProps) {
  const [currentPhase, setCurrentPhase] = useState(1);
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 1,
      role: 'boss',
      speaker: ROLE_NAME.boss,
      content: `目标很简单：提升${industry.name}的业务结果，但我只给你一个模糊方向。先别急着写方案，先把真实需求问清楚。`,
      timestamp: new Date(),
    },
    {
      id: 2,
      role: 'mentor',
      speaker: ROLE_NAME.mentor,
      content: '建议你先追问三件事：目标用户是谁、核心场景是什么、成功指标怎么定义。',
      timestamp: new Date(Date.now() + 1000),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [userExchanges, setUserExchanges] = useState(0);
  const messageIdRef = useRef(3);
  const [auditWarnings, setAuditWarnings] = useState<string[]>([]);
  const [workspacePrd, setWorkspacePrd] = useState<string>(
    `# ${industry.name} PRD 草案\n\n## 1. 背景\n- 行业：${industry.industry}\n- 项目：${industry.name}\n`
  );
  const [workspaceUe, setWorkspaceUe] = useState<string>('graph TD\nA[用户进入功能] --> B[完成关键行为]');
  const [score, setScore] = useState<ScoreState>({
    logic: 55,
    analysis: 50,
    tech: 45,
    total: 50,
    level: 'L1 新人产品',
  });
  const [metrics, setMetrics] = useState<MetricsState>({
    retention: 0,
    apiDelay: 0,
    accuracy: 0,
    cac: 0,
  });
  const [votes, setVotes] = useState<VoteState>({
    boss: null as null | boolean,
    rd: null as null | boolean,
    market: null as null | boolean,
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const currentStage = STAGES[currentPhase - 1];
  const progress = Math.round(((currentPhase - 1) / STAGES.length) * 100);
  const approvalCount = [votes.boss, votes.rd, votes.market].filter(Boolean).length;

  const roleWeights = {
    boss: currentStage.mainAgent === 'boss' ? 0.5 : 0.2,
    mentor: currentStage.mainAgent === 'mentor' ? 0.45 : 0.2,
    rd: currentStage.mainAgent === 'rd' ? 0.5 : 0.2,
    market: currentPhase >= 6 ? 0.35 : 0.1,
  };

  const appendMessage = (role: AgentRole, content: string) => {
    const newId = messageIdRef.current++;
    setMessages((prev) => [
      ...prev,
      {
        id: newId,
        role,
        speaker: ROLE_NAME[role],
        content,
        timestamp: new Date(),
      },
    ]);
  };

  useEffect(() => {
    if (currentPhase === 6 && votes.boss === null && votes.rd === null && votes.market === null) {
      appendMessage('system', '评审会已开始：你需要获得至少 2/3 赞成票。');
      appendMessage('boss', '问题1：你的核心业务目标和过会标准是什么？');
      appendMessage('market', '问题2：获客成本和转化路径如何控制？');
      appendMessage('rd', '问题3：接口响应延迟和稳定性怎么保障？');
    }
  }, [currentPhase, votes.boss, votes.market, votes.rd]);

  const syncLatestToWorkspace = () => {
    const latestUserMessage = [...messages].reverse().find((item) => item.role === 'user');
    if (!latestUserMessage) return;

    const featureName =
      latestUserMessage.content.match(/“([^”]+)”/)?.[1] ??
      latestUserMessage.content.match(/"([^"]+)"/)?.[1] ??
      latestUserMessage.content.slice(0, 14);

    setWorkspacePrd((prev) => {
      const section = `\n## ${currentPhase}.${featureName}\n- 阶段：${currentStage.title}\n- 需求描述：${latestUserMessage.content}\n- 验收标准：待细化\n`;
      return prev + section;
    });
    setWorkspaceUe((prev) => `${prev}\nB --> ${currentPhase}${Math.floor(Math.random() * 100)}[${featureName}]`);
    appendMessage('system', `已同步至PRD：${featureName}`);
  };

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const trimmedInput = input.trim();
    appendMessage('user', trimmedInput);
    setInput('');
    setLoading(true);
    setUserExchanges((prev) => prev + 1);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmedInput,
          stage: currentPhase,
          score,
          metrics,
          votes,
        }),
      });

      if (!response.ok) {
        appendMessage('system', '后端编排服务调用失败，请稍后重试。');
        return;
      }

      const result = (await response.json()) as ChatOrchestratorOutput;
      appendMessage(result.replyRole, result.replyContent);
      setScore(result.score);
      setMetrics(result.metrics);
      setVotes(result.votes);
      if (result.warnings.length > 0) {
        setAuditWarnings((prev) => [...result.warnings, ...prev].slice(0, 3));
      }
      result.systemMessages.forEach((message) => appendMessage('system', message));

      if (result.stageAdvanced && userExchanges >= 1 && currentPhase < 6) {
        setCurrentPhase((prev) => Math.min(prev + 1, 6));
        setUserExchanges(0);
        if (result.stageNotice) {
          appendMessage('system', result.stageNotice);
        }
      }
    } catch (_error) {
      appendMessage('system', '后端编排服务异常，请检查网络或稍后重试。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4 lg:p-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
          >
            ← 返回项目卡片
          </button>
          <span className="text-sm text-slate-500">总进度: {progress}%</span>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-4 flex flex-wrap gap-2">
            {STAGES.map((stage, index) => {
              const step = index + 1;
              const isActive = currentPhase === step;
              const isDone = currentPhase > step;
              return (
                <span
                  key={stage.tab}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {stage.tab}
                </span>
              );
            })}
          </div>

          <div className="grid grid-cols-[minmax(0,60fr)_minmax(0,35fr)] justify-between gap-4">
            <section className="rounded-md border border-slate-200 bg-slate-50">
              <div className="border-b border-slate-200 bg-white px-4 py-3">
                <h1 className="text-lg font-semibold text-slate-900">
                  初级产品经理入门 - {industry.name}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  当前阶段：{currentStage.title}（{currentStage.loop}）
                </p>
              </div>

              <div className="h-[560px] overflow-y-auto p-4">
                {messages.map((message) => (
                  <div key={message.id} className="mb-4">
                    <p className="mb-1 text-sm font-medium text-slate-700">
                      {message.speaker}
                    </p>
                    <div
                      className={`max-w-[92%] rounded-md px-4 py-3 text-sm leading-6 ${
                        message.role === 'user'
                          ? 'ml-auto bg-blue-500 text-white'
                          : message.role === 'system'
                            ? 'border border-amber-200 bg-amber-50 text-amber-800'
                            : 'bg-white text-slate-700 shadow-sm'
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="mb-4">
                    <p className="mb-1 text-sm font-medium text-slate-700">{ROLE_NAME[currentStage.mainAgent]}</p>
                    <div className="inline-flex rounded-md bg-white px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                        <span
                          className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                          style={{ animationDelay: '0.1s' }}
                        />
                        <span
                          className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                          style={{ animationDelay: '0.2s' }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-slate-200 bg-white p-3">
                <div className="mb-2 flex justify-end">
                  <button
                    onClick={syncLatestToWorkspace}
                    className="rounded-md border border-blue-200 px-3 py-1 text-xs font-medium text-blue-600 transition hover:bg-blue-50"
                  >
                    同步至 PRD
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="请输入你的回答..."
                    className="h-11 flex-1 rounded-md border border-slate-300 px-3 text-sm outline-none transition focus:border-blue-400"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={loading || !input.trim()}
                    className="h-11 rounded-md bg-blue-500 px-5 text-sm font-medium text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    发送
                  </button>
                </div>
              </div>
            </section>

            <aside className="rounded-md border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">项目信息与工作台</h2>

              <div className="mb-4">
                <p className="mb-2 text-sm font-semibold text-slate-700">当前对话角色</p>
                <div className="flex items-center gap-2 rounded-md bg-slate-50 p-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    {industry.scenario.roleName.slice(0, 1)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{industry.scenario.roleName}</p>
                    <p className="text-xs text-slate-500">{industry.scenario.roleTitle}</p>
                  </div>
                </div>
              </div>

              <div className="mb-4 text-sm text-slate-600">
                <p className="mb-2 font-semibold text-slate-700">项目背景</p>
                <div className="rounded-md bg-slate-50 p-3 leading-7">
                  <p>{industry.scenario.intro}</p>
                  <p className="mt-2 font-semibold text-slate-700">【公司背景】</p>
                  {industry.scenario.companyBackground.map((item) => (
                    <p key={item}>- {item}</p>
                  ))}
                  <p className="mt-2 font-semibold text-slate-700">【当前情况】</p>
                  <p>{industry.scenario.currentSituation}</p>
                  <p className="mt-2 font-semibold text-slate-700">【你的任务】</p>
                  {industry.scenario.tasks.map((task, index) => (
                    <p key={task}>
                      {index + 1}. {task}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-700">项目阶段</p>
                <ul className="space-y-1 text-sm text-slate-600">
                  {STAGES.map((phase) => (
                    <li
                      key={phase.id}
                      className={`${currentPhase === phase.id ? 'font-semibold text-blue-600' : ''}`}
                    >
                      {phase.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-md bg-blue-50 p-3">
                <p className="mb-2 text-sm font-semibold text-blue-700">动态逻辑引擎</p>
                <p className="text-xs text-blue-800">主聊Agent：{ROLE_NAME[currentStage.mainAgent]}</p>
                <p className="mt-1 text-xs text-blue-800">
                  发言权重：老板 {Math.round(roleWeights.boss * 100)}% / 研发 {Math.round(roleWeights.rd * 100)}% / 导师 {Math.round(roleWeights.mentor * 100)}% / 市场 {Math.round(roleWeights.market * 100)}%
                </p>
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-sm font-semibold text-slate-700">专业度评分</p>
                <p className="text-xs text-slate-600">逻辑 {score.logic} / 分析 {score.analysis} / 技术 {score.tech}</p>
                <p className="mt-1 text-xs font-semibold text-slate-700">
                  职业等级：{score.level}（总分 {score.total}）
                </p>
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-sm font-semibold text-slate-700">结构化工作台</p>
                <div className="max-h-36 overflow-y-auto rounded border bg-white p-2">
                  <p className="mb-1 text-xs font-semibold text-slate-600">PRD 片段</p>
                  <pre className="whitespace-pre-wrap text-[11px] leading-5 text-slate-700">{workspacePrd}</pre>
                </div>
                <div className="mt-2 max-h-28 overflow-y-auto rounded border bg-white p-2">
                  <p className="mb-1 text-xs font-semibold text-slate-600">UE 流程(Mermaid)</p>
                  <pre className="whitespace-pre-wrap text-[11px] leading-5 text-slate-700">{workspaceUe}</pre>
                </div>
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-sm font-semibold text-slate-700">实时审计</p>
                {auditWarnings.length === 0 ? (
                  <p className="text-xs text-emerald-700">当前未触发红线警告</p>
                ) : (
                  <ul className="space-y-1 text-xs text-rose-700">
                    {auditWarnings.map((warning, index) => (
                      <li key={`${warning}-${index}`}>- {warning}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-sm font-semibold text-slate-700">数据模拟器</p>
                <p className="text-xs text-slate-600">留存率：{metrics.retention || '--'}%</p>
                <p className="text-xs text-slate-600">API延迟：{metrics.apiDelay || '--'}ms</p>
                <p className="text-xs text-slate-600">准确率：{metrics.accuracy || '--'}%</p>
                <p className="text-xs text-slate-600">CAC：{metrics.cac || '--'} 元</p>
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-sm font-semibold text-slate-700">会审投票</p>
                <p className="text-xs text-slate-600">老板：{votes.boss === null ? '待投票' : votes.boss ? '赞成' : '反对'}</p>
                <p className="text-xs text-slate-600">市场：{votes.market === null ? '待投票' : votes.market ? '赞成' : '反对'}</p>
                <p className="text-xs text-slate-600">研发：{votes.rd === null ? '待投票' : votes.rd ? '赞成' : '反对'}</p>
                <p className="mt-1 text-xs font-semibold text-slate-700">当前赞成票：{approvalCount}/3</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
