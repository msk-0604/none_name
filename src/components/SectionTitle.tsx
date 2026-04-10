type SectionTitleProps = {
  en: string;
  ja: string;
};

export default function SectionTitle({ en, ja }: SectionTitleProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs tracking-[0.2em] text-[#d7c8ac]">{en}</p>
      <h2 className="font-[var(--font-noto-serif-jp)] text-2xl md:text-4xl">{ja}</h2>
    </div>
  );
}
