import React from "react";

interface Props {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export default function MetricCard({ icon, label, value }: Props) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">
      <div className="flex items-center gap-2 text-white/80 mb-1">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}
