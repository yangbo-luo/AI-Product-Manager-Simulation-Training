import OpenAI from 'openai';
import type { AgentRole } from '@/lib/orchestrator';

const API_KEY = process.env.OPENAI_API_KEY || process.env.DASHSCOPE_API_KEY || '';
const MODEL = process.env.OPENAI_MODEL || 'qwen-plus';
const BASE_URL = process.env.OPENAI_BASE_URL || undefined;

const llmClient = API_KEY
  ? new OpenAI({
      apiKey: API_KEY,
      baseURL: BASE_URL,
    })
  : null;

function roleInstruction(role: AgentRole): string {
  if (role === 'boss') return '你是老板，关注业务目标、ROI、过会标准。语气直接。';
  if (role === 'rd') return '你是研发经理，关注接口契约、延迟、稳定性、排期风险。';
  if (role === 'market') return '你是市场经理，关注获客成本、转化路径、增长策略。';
  if (role === 'mentor') return '你是产品导师，关注方法论、结构化表达和可执行性。';
  return '你是系统助手。';
}

export function canUseLlm(): boolean {
  return Boolean(llmClient);
}

export async function generateRoleReply(params: {
  role: AgentRole;
  stage: number;
  userText: string;
  fallbackReply: string;
}): Promise<string> {
  if (!llmClient) return params.fallbackReply;

  const systemPrompt = `
你在“产品职场模拟”中扮演固定角色。
${roleInstruction(params.role)}
当前阶段：${params.stage}
输出要求：
1. 全中文；
2. 2-4 句话；
3. 先指出关键问题，再给下一步建议；
4. 不要输出 JSON，不要使用 Markdown 标题。
`.trim();

  const userPrompt = `
用户刚刚输入：
${params.userText}

请以你的角色给出下一轮追问或反馈。可参考这条规则引擎建议（可改写但保持意图）：
${params.fallbackReply}
`.trim();

  try {
    const completion = await llmClient.chat.completions.create({
      model: MODEL,
      temperature: 0.5,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    });
    return completion.choices[0]?.message?.content?.trim() || params.fallbackReply;
  } catch {
    return params.fallbackReply;
  }
}
