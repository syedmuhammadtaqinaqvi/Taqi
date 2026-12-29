import Image from "next/image";
import { otherWork, staffora } from "@/data/content";

export function SelectedWork() {
  return (
    <section
      id="work"
      data-tone="dark"
      aria-labelledby="work-heading"
      className="work-section flow-section"
    >
      <div data-work-pin className="work-pin page-shell">
        <div className="work-pin-copy">
          <p className="kicker mb-4">03 — Selected work</p>
          <p className="kicker mb-4">{staffora.kicker}</p>
          <div className="flex items-center gap-4">
            <Image
              src={staffora.icon.src}
              alt={staffora.icon.alt}
              width={staffora.icon.width}
              height={staffora.icon.height}
              sizes="64px"
              className="h-16 w-16 rounded-[var(--radius-sm)]"
            />
            <h2
              id="work-heading"
              data-reveal-heading
              className="type-heading"
            >
              {staffora.name}.
            </h2>
          </div>
          <p data-reveal-body className="type-body mt-4 max-w-2xl text-muted">
            {staffora.summary}
          </p>
          <p data-reveal-body className="type-body mt-3 max-w-2xl text-paper">
            {staffora.role}
          </p>
          <a
            href={staffora.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-4"
          >
            {staffora.hrefLabel}
          </a>
        </div>

        <div
          className="staffora-gallery"
          data-staffora-gallery
          tabIndex={0}
          aria-label="Staffora screenshots"
        >
          <ul className="staffora-track" data-staffora-track>
            {staffora.shots.map((shot) => (
              <li key={shot.src} className="staffora-slide" data-reveal-shot>
                <figure className="staffora-shot">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 1023px) 78vw, 22vw"
                    className="h-auto w-full"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="other-work page-shell">
        <p className="kicker mb-4">Other work</p>
        <ul className="other-work-list">
          {otherWork.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="other-work-row"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
