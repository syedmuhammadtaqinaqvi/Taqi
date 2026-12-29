import { FinaleDots } from "@/components/FinaleDots";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/content";

export function Finale() {
  return (
    <section
      id="connect"
      data-tone="accent"
      aria-label="Contact details"
      className="finale-section flow-section"
    >
      <FinaleDots />
      <div className="finale-panel page-shell">
        <p className="kicker mb-4">Connect</p>
        <h2 className="finale-title">On my own terms.</h2>
        <div className="finale-note">
          {profile.finaleNote.map((line) => (
            <p key={line} className="type-body">
              {line}
            </p>
          ))}
        </div>
      </div>
      <footer className="site-footer page-shell">
        <p className="type-body break-words">{profile.fullName}</p>
        <SocialLinks className="text-sm" />
        <p className="type-body">{profile.location}</p>
      </footer>
    </section>
  );
}
