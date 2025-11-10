import { LucideLoader } from "lucide-react";

type LoaderProps = {
  label?: string;
  className?: string;
};

export default function Loader({
  label = "Loading...",
  className = "",
}: LoaderProps) {
  return (
    <div
      className={`flex flex-col items-center gap-4 ${className}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <LucideLoader className="size-16 animate-spin text-amber-500" />
      <span className="font-mono text-lg font-bold uppercase tracking-wide mt-4">
        {label}
      </span>
    </div>
  );
}
