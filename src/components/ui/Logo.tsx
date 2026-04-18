type LogoProps = {
  light?: boolean;
};

export const Logo = ({ light = false }: LogoProps) => (
  <div className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[0.22em]">
    <span className={light ? 'text-base' : 'text-text'}>VELOX</span>
    <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
  </div>
);
