import React, { useState } from "react";
import { getImageForContent } from "../utils/imageMapper";

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

export default function OptimizedImage({ src, alt, className, ...rest }: Props) {
  const [curSrc, setCurSrc] = useState(src);
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (curSrc === getImageForContent("default")) return;
    setCurSrc(getImageForContent("default"));
    img.removeAttribute("srcset");
  };

  return (
    <img
      src={curSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={handleError}
      {...rest}
    />
  );
}
