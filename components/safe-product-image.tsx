"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";

type SafeProductImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

export function SafeProductImage({
  src,
  alt,
  fill,
  sizes,
  priority,
  className
}: SafeProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="grid h-full w-full place-items-center bg-mist text-center text-slate-400">
        <div>
          <ImageIcon className="mx-auto h-8 w-8" />
          <p className="mt-2 text-xs font-bold">Photo coming soon</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : 800}
      height={fill ? undefined : 800}
      sizes={sizes}
      priority={priority}
      unoptimized={src.startsWith("/product-photos/")}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
