import { isPlaceholder, site } from "@/content/site";
import { ContactIcon } from "./ContactIcon";

const linkButton =
  "inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-border px-5 text-[15px] font-medium text-text transition-colors sm:w-auto";

export function Contact() {
  const { eyebrow, line, email, links } = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y pb-20 lg:pb-32">
      <div className="page-x page-grid">
        <div className="col-span-full lg:col-span-10">
          <p className="text-meta text-muted">{eyebrow}</p>
          <h2 id="contact-title" className="text-display-l lg:text-display-xl mt-4 text-text">
            {line.map((seg, i) =>
              seg.em ? (
                <em key={i} className="italic text-accent">
                  {seg.text}
                </em>
              ) : (
                <span key={i}>{seg.text}</span>
              ),
            )}
          </h2>

          <p className="mt-10">
            {isPlaceholder(email) ? (
              <span className="font-serif text-[32px] leading-10 text-accent sm:text-[44px] sm:leading-[52px]">
                {email}
              </span>
            ) : (
              <a
                href={`mailto:${email}`}
                className="font-serif text-[32px] leading-10 text-accent underline-offset-8 hover:underline sm:text-[44px] sm:leading-[52px]"
              >
                {email}
              </a>
            )}
          </p>

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {links.map((link) => (
              <li key={link.label}>
                {isPlaceholder(link.href) ? (
                  <span aria-disabled="true" className={linkButton}>
                    <ContactIcon name={link.icon} className="text-muted" />
                    {link.label}
                    <span className="font-mono text-[12px] text-faint">{link.href}</span>
                  </span>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group ${linkButton} hover:bg-surface-hover`}
                  >
                    <ContactIcon
                      name={link.icon}
                      className="text-muted transition-colors group-hover:text-text"
                    />
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
