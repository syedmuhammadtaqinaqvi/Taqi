import Image from "next/image";
import { profile, whyWorkWithMe } from "@/data/content";

export function About() {
  return (
    <section
      id="about"
      data-tone="dark"
      aria-labelledby="about-heading"
      className="section-space page-shell flow-section"
    >
      <div className="mb-10 flex items-end justify-between gap-6 md:mb-12">
        <p className="kicker">02 — About</p>
        <p className="hidden type-body text-muted md:block">{profile.location}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="panel relative aspect-[3/4] lg:col-span-6 lg:aspect-auto lg:min-h-[40rem]">
          <Image
            src="/images/taqi-naqvi.webp"
            alt="Portrait of Taqi Naqvi"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_18%]"
            priority
          />
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-6">
          <div>
            <h2
              id="about-heading"
              data-reveal-heading
              className="type-heading"
            >
              I build products
              <br />
              people can use.
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-muted">
              {profile.about.map((paragraph) => (
                <p key={paragraph} data-reveal-body className="type-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <dl className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <dt className="kicker mb-2">Role</dt>
              <dd className="type-subheading">{profile.role}</dd>
            </div>
            <div>
              <dt className="kicker mb-2">Based in</dt>
              <dd className="type-subheading">{profile.location}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-12 md:mt-16 md:pt-12">
        <p className="kicker mb-6">Why work with me</p>
        <h3 data-reveal-heading className="type-heading max-w-3xl">
          Three things I bring to a team.
        </h3>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {whyWorkWithMe.map((item, index) => (
            <li key={item.title} className="border-t border-line pt-6">
              <p className="type-label text-muted">0{index + 1}</p>
              <h4 className="type-subheading mt-4">{item.title}</h4>
              <p data-reveal-body className="type-body mt-4 text-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
