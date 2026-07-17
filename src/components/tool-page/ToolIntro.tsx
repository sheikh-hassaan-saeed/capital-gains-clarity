interface ToolIntroProps {
  intro: string;
}

export default function ToolIntro({ intro }: ToolIntroProps) {
  if (!intro) return null;
  return (
    <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
      <p className="text-slate-600 leading-relaxed text-[15px]">{intro}</p>
    </div>
  );
}
