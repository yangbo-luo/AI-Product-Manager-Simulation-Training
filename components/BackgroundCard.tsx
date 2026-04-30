'use client';

interface BackgroundInfo {
  market: string;
  trends: string[];
  competitors: string[];
}

interface BackgroundCardProps {
  info: BackgroundInfo;
}

export default function BackgroundCard({ info }: BackgroundCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-gray-900 mb-3">市场背景</h3>
      <div className="space-y-3 text-sm">
        <div>
          <p className="text-gray-600 font-medium">市场概况</p>
          <p className="text-gray-900 mt-1 text-xs leading-relaxed">{info.market}</p>
        </div>
        <div>
          <p className="text-gray-600 font-medium">市场趋势</p>
          <ul className="mt-1 space-y-1">
            {info.trends.map((trend, idx) => (
              <li key={idx} className="text-gray-900 text-xs flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>{trend}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-gray-600 font-medium">主要竞争对手</p>
          <ul className="mt-1 space-y-1">
            {info.competitors.map((competitor, idx) => (
              <li key={idx} className="text-gray-900 text-xs flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>{competitor}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
