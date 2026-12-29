import { profile } from "@/data/content";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      <li>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link link-underline"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link link-underline"
        >
          GitHub
        </a>
      </li>
    </ul>
  );
}
