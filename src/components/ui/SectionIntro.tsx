type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export const SectionIntro = ({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionIntroProps) => (
  <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
    {eyebrow ? (
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
        {eyebrow}
      </p>
    ) : null}
    <h2 className="font-display text-[2rem] font-bold leading-[1.05] text-text sm:text-[2.5rem] lg:text-[3.5rem]">
      {title}
    </h2>
    {description ? (
      <p className="mt-5 max-w-2xl text-base leading-7 text-subdued sm:text-lg">{description}</p>
    ) : null}
  </div>
);
