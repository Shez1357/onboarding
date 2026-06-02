export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "w-7 h-7" : "w-8 h-8 sm:w-9 sm:h-9";
  const text = size === "sm" ? "text-sm" : "text-sm sm:text-base";

  return (
    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
      <div
        className={`${dim} shrink-0 rounded-xl sm:rounded-2xl bg-lumi-fg flex items-center justify-center`}
        aria-hidden
      >
        <span className="text-lumi-accent-fg text-xs sm:text-sm font-semibold">
          L
        </span>
      </div>
      <span
        className={`${text} font-semibold tracking-tight text-lumi-fg truncate`}
      >
        Lumi
      </span>
    </div>
  );
}