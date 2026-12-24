interface Photo {
  width: number;
  height: number;
  src: string;
  avif: string;
  webp: string;
  jpg: string;
}

interface PictureProps {
  photo: Photo;
  alt: string;
  sizes: string;
  className?: string;
}

/** Every photo is below the fold, so all of them load lazily. */
export function Picture({ photo, alt, sizes, className }: PictureProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      <img
        className={className}
        alt={alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        srcSet={photo.jpg}
        src={photo.src}
      />
    </picture>
  );
}
