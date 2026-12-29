import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/content";

export function SiteFooter() {
  return (
    <footer
      data-tone="accent"
      className="site-footer page-shell"
    >
      <p className="type-body break-words">{profile.fullName}</p>
      <SocialLinks className="text-sm" />
      <p className="type-body">{profile.location}</p>
    </footer>
  );
}
