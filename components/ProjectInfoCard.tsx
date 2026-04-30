'use client';

interface ProjectInfo {
  name: string;
  description: string;
  market: string;
  targetUsers: string;
}

interface ProjectInfoCardProps {
  info: ProjectInfo;
}

export default function ProjectInfoCard({ info }: ProjectInfoCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-gray-900 mb-3">项目信息</h3>
      <div className="space-y-3 text-sm">
        <div>
          <p className="text-gray-600 font-medium">项目名称</p>
          <p className="text-gray-900 mt-1">{info.name}</p>
        </div>
        <div>
          <p className="text-gray-600 font-medium">项目描述</p>
          <p className="text-gray-900 mt-1">{info.description}</p>
        </div>
        <div>
          <p className="text-gray-600 font-medium">目标市场</p>
          <p className="text-gray-900 mt-1">{info.market}</p>
        </div>
        <div>
          <p className="text-gray-600 font-medium">目标用户</p>
          <p className="text-gray-900 mt-1">{info.targetUsers}</p>
        </div>
      </div>
    </div>
  );
}
