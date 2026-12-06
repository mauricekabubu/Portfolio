"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useState } from "react";
import type { MouseEvent } from "react";
import type { ProductScreenshot as ProductScreenshotData } from "@/data/products";

type ProductScreenshotProps = {
  image: ProductScreenshotData;
  productName: string;
  onImageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  sizes?: string;
  className?: string;
};

export default function ProductScreenshot({
  image,
  productName,
  onImageClick,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  className = "",
}: ProductScreenshotProps) {
  const [loadedSource, setLoadedSource] = useState<string | null>(null);
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const imageStatus =
    loadedSource === image.src
      ? "loaded"
      : failedSource === image.src
        ? "missing"
        : "loading";

  return (
    <div
      className={`relative aspect-[16/9] overflow-hidden bg-[#F1F5F9] dark:bg-[#172338] ${className}`}
      aria-busy={imageStatus === "loading"}
    >
      {imageStatus !== "missing" && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover"
          onLoad={() => setLoadedSource(image.src)}
          onError={() => setFailedSource(image.src)}
        />
      )}

      {imageStatus !== "loaded" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center"
          role="status"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D0D5DD] bg-white text-[#2563EB] dark:border-[#344054] dark:bg-[#111C2E] dark:text-[#60A5FA]">
            <ImageIcon size={20} aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-[#344054] dark:text-[#CBD5E1]">
            {imageStatus === "loading" ? "Loading screenshot…" : "Screenshot coming soon"}
          </span>
          <span className="font-mono text-[10px] tracking-wider text-[#667085] dark:text-[#94A3B8]">
            {productName.toLocaleUpperCase()} · {image.label.toLocaleUpperCase()}
          </span>
        </div>
      )}

      {imageStatus === "loaded" && onImageClick && (
        <button
          type="button"
          onClick={onImageClick}
          aria-label={`Open ${image.label} screenshot for ${productName}`}
          className="absolute inset-0 h-full w-full cursor-zoom-in"
        />
      )}
    </div>
  );
}
