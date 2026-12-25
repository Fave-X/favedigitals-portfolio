import type { WorkMedia as Media } from "@/lib/types";

type Props = {
  media: Media;
  /** Controls on case-study pages; muted loop previews elsewhere. */
  controls?: boolean;
  className?: string;
};

/** Screenshot image or screen recording with its screenshot as poster. */
export function WorkMedia({ media, controls = false, className }: Props) {
  if (media.type === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className={`block h-auto w-full bg-surface ${className ?? ""}`}
      />
    );
  }

  return (
    <video
      className={`block h-auto w-full bg-surface ${className ?? ""}`}
      width={media.width}
      height={media.height}
      poster={media.poster}
      preload="none"
      muted
      playsInline
      loop={!controls}
      autoPlay={!controls}
      controls={controls}
      aria-label={media.alt}
    >
      <source src={media.src} type="video/mp4" />
    </video>
  );
}
