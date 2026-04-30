import { INDUSTRIES, IndustryProject } from '@/lib/industries';
import { ChevronRight } from 'lucide-react';

interface IndustrySelectProps {
  onSelectIndustry: (industry: IndustryProject) => void;
}

export default function IndustrySelect({ onSelectIndustry }: IndustrySelectProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900">AI产品经理模拟训练</h1>
          <p className="mt-4 text-lg text-gray-600">
            选择一个行业背景，与AI导师互动，学习完整的产品规划流程
          </p>
        </div>

        {/* Industry Selection Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry.id}
              onClick={() => onSelectIndustry(industry)}
              className="group relative overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-6 transition-all hover:border-blue-500 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <span className="text-lg font-bold text-blue-600">
                        {industry.industry.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{industry.industry}</h2>
                      <p className="text-sm text-gray-500">{industry.name}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-600">{industry.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {industry.trends.slice(0, 2).map((trend) => (
                      <span
                        key={trend}
                        className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700"
                      >
                        {trend}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronRight className="ml-4 h-6 w-6 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-500" />
              </div>
            </button>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 rounded-lg bg-blue-50 p-6 text-center">
          <p className="text-sm text-gray-600">
            每个行业场景都包含真实的市场背景、竞争分析和用户洞察。
            <br />
            通过完成5个阶段的任务，你将学会完整的产品规划流程。
          </p>
        </div>
      </div>
    </main>
  );
}
