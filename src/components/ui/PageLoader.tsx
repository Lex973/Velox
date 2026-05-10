export const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-base">
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
      <div className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[0.22em]">
        <span className="text-text">VELOX</span>
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
      </div>
    </div>
  </div>
);
