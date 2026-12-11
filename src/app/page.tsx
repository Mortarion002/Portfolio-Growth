import { ExperienceRow } from "@/components/experience-row";
import { ImpactStats } from "@/components/impact-stats";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectList } from "@/components/project-list";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-12">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <SectionHeading>About</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      <section id="impact" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <SectionHeading>Impact</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <ImpactStats stats={DATA.impact} />
        </BlurFade>
      </section>

      <section id="experience" className="space-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <SectionHeading>Experience</SectionHeading>
        </BlurFade>
        {DATA.work.map((work, id) => (
          <BlurFade key={work.company} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
            <ExperienceRow
              company={work.company}
              title={work.title}
              logoUrl={work.logoUrl}
              href={work.href}
              period={`${work.start} - ${work.end}`}
              highlights={work.highlights}
            />
          </BlurFade>
        ))}
      </section>

      <section id="case-studies" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <SectionHeading>Case study</SectionHeading>
        </BlurFade>
        {DATA.caseStudies.map((study) => (
          <BlurFade key={study.title} delay={BLUR_FADE_DELAY * 10}>
            <div className="rounded-lg border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-sm">
                  {study.href ? (
                    <Link href={study.href} target="_blank" className="hover:underline">
                      {study.title}
                    </Link>
                  ) : (
                    study.title
                  )}
                </h3>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {study.date}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">{study.subtitle}</div>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">
                {study.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </section>

      <section id="projects" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <SectionHeading>Projects</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <ProjectList projects={DATA.projects} />
        </BlurFade>
      </section>

      <section id="content" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <SectionHeading>Content</SectionHeading>
        </BlurFade>
        {DATA.content.map((item) => (
          <BlurFade key={item.title} delay={BLUR_FADE_DELAY * 14}>
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-semibold text-sm">
                  {item.href ? (
                    <Link href={item.href} target="_blank" className="hover:underline">
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <span className="text-xs text-muted-foreground">{item.platform}</span>
            </div>
          </BlurFade>
        ))}
      </section>

      <section id="skills" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <SectionHeading>Skills</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <div className="space-y-3">
            {DATA.skills.map((group) => (
              <div key={group.group} className="space-y-1.5">
                <h3 className="text-xs uppercase tracking-wide text-muted-foreground">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-1">
                  {group.items.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      <section id="education" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 17}>
          <SectionHeading>Education</SectionHeading>
        </BlurFade>
        {DATA.education.map((education) => (
          <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 18}>
            <ResumeCard
              href={education.href}
              logoUrl={education.logoUrl}
              altText={education.school}
              title={education.school}
              subtitle={education.degree}
              period={`${education.start} - ${education.end}`}
            />
          </BlurFade>
        ))}
      </section>

      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 19}>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                <a href={`mailto:${DATA.contact.email}`}>Email me</a>
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hiring for GTM, growth or automation work? I&apos;d like to hear
                about it.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
