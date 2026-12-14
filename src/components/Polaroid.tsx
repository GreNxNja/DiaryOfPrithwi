interface PolaroidProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  taped?: boolean;
  className?: string;
}

const Polaroid = ({
  src,
  alt,
  caption,
  width,
  height,
  taped = false,
  className = "",
}: PolaroidProps) => (
  <figure
    className={`relative bg-[hsl(36_40%_98%)] p-3 pb-4 shadow-lg ring-1 ring-black/5 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none ${className}`}
  >
    {taped && (
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[hsl(40_45%_76%/0.85)] shadow-sm"
      />
    )}
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width={width}
      height={height}
      className="h-auto w-full sepia-[.15]"
    />
    <figcaption className="pt-3 text-center font-hand text-sm text-[hsl(20_10%_25%)]">
      {caption}
    </figcaption>
  </figure>
);

export default Polaroid;
