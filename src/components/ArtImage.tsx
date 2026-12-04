import { getImageProps } from "next/image";

/**
 * A fill image with a separate picture for phones (art direction), for heroes whose phone
 * video has its own square poster. Phones only download the small
 * square file; tablets and desktops get the wide one. Fills its positioned parent.
 */
export function ArtImage({
  alt,
  src,
  phoneSrc,
  position = "center",
  priority,
  media = "(max-width: 767px)",
  sizes = "100vw",
}: {
  alt: string;
  src: string;
  phoneSrc: string;
  position?: string;
  priority?: boolean;
  /** When the phone picture applies (default: under 768px) */
  media?: string;
  sizes?: string;
}) {
  const common = { alt, fill: true, sizes, priority };
  const {
    props: { srcSet: phoneSet },
  } = getImageProps({ ...common, src: phoneSrc });
  const { props } = getImageProps({ ...common, src });
  return (
    <picture>
      <source media={media} srcSet={phoneSet} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes through props */}
      <img {...props} className="object-cover" style={{ ...props.style, objectPosition: position }} />
    </picture>
  );
}
