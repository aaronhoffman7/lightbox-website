import React from "react";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
  unoptimized?: boolean;
};

// Plain <img> stand-in for next/image so components render in Preview.js
export default function Image({
  src,
  alt,
  fill,
  priority,
  quality,
  placeholder,
  blurDataURL,
  unoptimized,
  style,
  ...rest
}: ImageProps) {
  void quality;
  void placeholder;
  void blurDataURL;
  void unoptimized;

  const fillStyle: React.CSSProperties = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : {};

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : src.src}
      alt={alt ?? ""}
      loading={priority ? "eager" : rest.loading ?? "lazy"}
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  );
}
