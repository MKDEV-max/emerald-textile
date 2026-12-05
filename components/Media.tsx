import Image from "next/image";
import { assetPath } from "@/lib/site";
import type { ImageAsset } from "@/lib/types";
import s from "./Media.module.css";

export function Media({ image, ratio, sizes, priority, className }: {
  image: ImageAsset;
  ratio?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={className ? `${s.media} ${className}` : s.media} style={{ aspectRatio: ratio }}>
      <Image src={assetPath(image.src)} alt={image.alt} fill sizes={sizes} preload={priority} />
    </div>
  );
}
