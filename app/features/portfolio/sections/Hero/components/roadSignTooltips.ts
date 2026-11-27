export type RoadSignPart = "contact-me" | "creative-engineer" | "visual-coder";

export interface RoadSignTooltipConfig {
  id: RoadSignPart;
  label: string;
  to: string;
}

export const ROAD_SIGN_TOOLTIPS: Record<RoadSignPart, RoadSignTooltipConfig> = {
  "contact-me": {
    id: "contact-me",
    label: "CONTACT",
    to: "/contact",
  },
  "creative-engineer": {
    id: "creative-engineer",
    label: "ABOUT ME",
    to: "/about",
  },
  "visual-coder": {
    id: "visual-coder",
    label: "MY WORKS",
    to: "/works",
  },
};
