import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  placeholderLabel?: string;
};

/** Fills its positioned parent. Shows a replaceable placeholder while `src` is empty. */
export function Photo({
  src,
  alt,
  sizes,
  priority,
  className = "",
  placeholderLabel = "Foto",
}: PhotoProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (foto belum ditambahkan)`}
        className="photo-placeholder absolute inset-0 flex items-center justify-center"
      >
        <span className="eyebrow text-[9px]!">{placeholderLabel}</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
