import { ActionFeature } from "../types";

export function ActionCard({ title, description, icon }: ActionFeature) {
  return (
    <div className="h-full p-6 rounded-2xl bg-white/[0.1] backdrop-blur-[16px] border border-white/[0.1] hover:bg-white/[0.15] transition-colors group">
      <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">{description}</p>
    </div>
  );
}
