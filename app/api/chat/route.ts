import { NextRequest, NextResponse } from 'next/server';
import { runChatOrchestrator, type ChatOrchestratorInput } from '@/lib/orchestrator';
import { canUseLlm, generateRoleReply } from '@/lib/llm';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatOrchestratorInput;

    if (!body?.text || !body?.stage || !body?.score || !body?.metrics || !body?.votes) {
      return NextResponse.json({ error: '请求参数不完整' }, { status: 400 });
    }

    const result = runChatOrchestrator(body);

    let replyContent = result.replyContent;
    if (canUseLlm() && result.replyRole !== 'system') {
      replyContent = await generateRoleReply({
        role: result.replyRole,
        stage: body.stage,
        userText: body.text,
        fallbackReply: result.replyContent,
      });
    }

    return NextResponse.json({
      ...result,
      replyContent,
      provider: canUseLlm() ? 'llm+rules' : 'rules-only',
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: '服务暂时不可用',
        detail: error instanceof Error ? error.message : 'unknown error',
      },
      { status: 500 }
    );
  }
}
