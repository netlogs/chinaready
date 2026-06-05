import Image from "next/image";

type LogoMarkProps = {
  className?: string;
  /** CSS pixel size (square) */
  size?: number;
  /** Prefer true above the fold (e.g. header logo) */
  priority?: boolean;
  /**
   * Alt text for the logo image. Pass "" only when the logo sits next to a
   * visible "ChinaReady" wordmark (i.e. it is purely decorative there).
   */
  alt?: string;
};

export default function LogoMark({
  className = "",
  size = 32,
  priority = false,
  alt = "ChinaReady logo",
}: LogoMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg ring-1 ring-slate-200/80 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/icon.png"
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-cover"
        priority={priority}
      />
    </span>
  );
}
