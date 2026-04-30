'use client';

interface Phase {
  id: number;
  title: string;
  color: string;
}

interface PhaseCardProps {
  phase: Phase;
}

export default function PhaseCard({ phase }: PhaseCardProps) {
  const phaseDescriptions: { [key: number]: string } = {
    1: '定义问题的核心是理解用户的真实需求。通过深入研究和分析，找出产品要解决的根本问题。',
    2: '收集用户数据、行为洞察和市场信息，为产品决策提供数据支撑。',
    3: '基于研究结果，制定产品愿景、目标和详细的产品路线图。',
    4: '将战略转化为具体的产品设计，并规划最小可行产品(MVP)的发布。',
    5: '产品上线后，通过用户反馈持续迭代改进产品。',
  };

  return (
    <div className={`rounded-lg border border-gray-200 ${phase.color} p-4 shadow-sm`}>
      <div className="mb-3 inline-block rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
        第 {phase.id} 阶段
      </div>
      <h3 className="font-semibold text-gray-900 mb-3">{phase.title}</h3>
      <p className="text-sm text-gray-700 leading-relaxed">
        {phaseDescriptions[phase.id]}
      </p>
      <div className="mt-4 pt-3 border-t border-gray-300">
        <p className="text-xs text-gray-600">💡 提示：完成2个问答后，将进入下一阶段</p>
      </div>
    </div>
  );
}
