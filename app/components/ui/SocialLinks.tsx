import { LogoBehance } from "~/components/logos/LogoBehance";
import { LogoGithub } from "~/components/logos/LogoGithub";
import { LogoInstagram } from "~/components/logos/LogoInstagram";
import { LogoLinkedin } from "~/components/logos/LogoLinkedin";

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/eurecsanimg/",
    label: "Visit Eurecsan on Instagram",
    Icon: LogoInstagram,
  },
  {
    name: "Behance",
    href: "https://www.behance.net/audewaputro15",
    label: "Visit Eurecsan on Behance",
    Icon: LogoBehance,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/eurecsan-dewantoro",
    label: "Visit Eurecsan on LinkedIn",
    Icon: LogoLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/rakelamben",
    label: "Visit Eurecsan on GitHub",
    Icon: LogoGithub,
  },
] as const;

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

export function SocialLinks({
  className = "flex flex-row items-center gap-4",
  iconClassName = "aspect-square max-w-[36px] text-[#B4CDD8] hover:text-[#5EC3F0] transition-colors",
}: SocialLinksProps) {
  return (
    <div className={className}>
      {SOCIAL_LINKS.map(({ name, href, label, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={name}
        >
          <Icon className={iconClassName} />
        </a>
      ))}
    </div>
  );
}
