import { memo, type ImgHTMLAttributes } from "react";
import railingPanelImg from "~/assets/images/railing-panel.webp";

interface RailingPanelProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {}

export const RailingPanel = memo(({ className = "", alt = "", ...props }: RailingPanelProps) => {
  return (
    <img
      src={railingPanelImg}
      alt={alt}
      width={1945}
      height={197}
      decoding="async"
      aria-hidden={alt === "" ? true : undefined}
      className={`h-auto w-auto max-w-none select-none ${className}`}
      {...props}
    />
  );
});
