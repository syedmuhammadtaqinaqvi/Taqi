import { education, experience } from "@/data/content";

export function Experience() {
  return (
    <section
      id="experience"
      data-tone="dark"
      aria-labelledby="experience-heading"
      className="section-space page-shell flow-section"
    >
      <div className="mb-12">
        <p className="kicker mb-6">05 — Experience</p>
        <h2
          id="experience-heading"
          data-reveal-heading
          className="type-heading"
        >
          Experience.
        </h2>
      </div>

      <ol className="relative pl-8">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-px bg-line"
        />
        <span
          aria-hidden="true"
          data-timeline-line
          className="absolute bottom-0 left-0 top-0 w-px origin-top scale-y-100 bg-accent"
        />
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="relative pb-12 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[2.25rem] top-2 h-2 w-2 rounded-full bg-accent"
            />
            <p className="kicker mb-4">{job.dates}</p>
            <h3 className="type-heading">{job.role}</h3>
            <p className="type-subheading mt-3 text-paper">
              {job.company}
              <span className="text-muted"> · {job.location}</span>
            </p>
            <ul className="mt-6 max-w-3xl space-y-3 text-muted">
              {job.points.map((point) => (
                <li key={point} data-reveal-body className="type-body">
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-16 border-t border-line pt-12">
        <p className="kicker mb-8">Education</p>
        <ul className="grid gap-8 md:grid-cols-3">
          {education.map((item) => (
            <li key={item.school} data-reveal-body>
              <p className="type-subheading">{item.credential}</p>
              <p className="type-body mt-3 text-muted">{item.school}</p>
              <p className="type-body mt-1 text-muted">{item.dates}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
