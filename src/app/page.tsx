import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AudienceBanner, Work } from "@/components/work";
import { DATA, GROUPS } from "@/data/resume";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const shipped = GROUPS.flatMap((g) => g.projects).filter((p) => p.status === "live").length;
const commits = GROUPS.flatMap((g) => g.projects).reduce((n, p) => n + (p.commits ?? 0), 0);

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-col gap-14">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="flex flex-col justify-between gap-2 gap-y-6 md:flex-row">
            <div className="order-2 flex flex-col gap-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text="Hi, I'm Mehrdad"
              />
              <BlurFade delay={BLUR_FADE_DELAY}>
                <p className="-mt-1 text-xs tracking-wide text-muted-foreground/80">
                  Mehrdad Nasrollahkhani
                </p>
              </BlurFade>
              <BlurFadeText
                className="max-w-[600px] text-muted-foreground md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 rounded-full border shadow-lg ring-4 ring-muted md:size-32">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
          <AudienceBanner />
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <dl className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border text-center">
              <div className="px-2 py-3">
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Live projects</dt>
                <dd className="text-2xl font-semibold tabular-nums">{shipped}</dd>
              </div>
              <div className="px-2 py-3">
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Commits</dt>
                <dd className="text-2xl font-semibold tabular-nums">{commits.toLocaleString()}+</dd>
              </div>
              <div className="px-2 py-3">
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Based in</dt>
                <dd className="text-lg font-semibold leading-8">Toronto</dd>
              </div>
            </dl>
          </BlurFade>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">How I build</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 6 + id * 0.03}>
                <div className="flex h-8 w-fit items-center rounded-xl border border-border bg-background px-4 ring-2 ring-border/20">
                  <span className="text-sm font-medium text-foreground">{skill}</span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <div className="flex flex-col items-center gap-y-4 rounded-xl border border-border p-8 text-center">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">Let&apos;s build something</h2>
            <p className="max-w-md text-balance text-muted-foreground">
              Have a process that should run itself, or an idea that needs shipping? Write to me at{" "}
              <a href={`mailto:${DATA.contact.email}`} className="font-medium text-foreground underline underline-offset-4">
                {DATA.contact.email}
              </a>
              .
            </p>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
