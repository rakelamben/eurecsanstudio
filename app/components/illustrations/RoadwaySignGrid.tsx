import { memo, type ImgHTMLAttributes } from "react";
import roadwaySignGridImg from "~/assets/images/roadway-sign-grid.webp";

interface RoadwaySignGridProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {}

export const RoadwaySignGrid = memo(({ className = "", alt = "", ...props }: RoadwaySignGridProps) => {
  return (
    <img
      src={roadwaySignGridImg}
      alt={alt}
      width={189}
      height={75}
      decoding="async"
      aria-hidden={alt === "" ? true : undefined}
      className={`select-none ${className}`}
      {...props}
    />
  );
});
