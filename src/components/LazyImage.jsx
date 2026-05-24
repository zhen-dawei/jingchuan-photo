import { useState } from "react";

export default function LazyImage({
  src,
  alt,
  className,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden">

      {/* 模糊占位层 */}

      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`
          absolute
          inset-0
          w-full
          h-full
          object-cover
          scale-110
          blur-2xl
          transition-opacity
          duration-700
          ${loaded ? "opacity-0" : "opacity-100"}
        `}
      />

      {/* 真正图片 */}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`
          transition-all
          duration-1000
          ${loaded
            ? "opacity-100 scale-100"
            : "opacity-0 scale-105"
          }
          ${className}
        `}
      />
    </div>
  );
}