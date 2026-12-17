"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { AUDIENCES, GROUPS, type Project, type Stage, type Status } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Visual } from "@/components/visuals";

const DELAY = 0.04;

const STATUS: Record<Status, { label: string; dot: string; ring: string }> = {
  live: { label: "Live", dot: "bg-emerald-500", ring: "text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/30" },
  beta: { label: "Beta", dot: "bg-amber-500", ring: "text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/30" },
  building: { label: "Building", dot: "bg-sky-500", ring: "text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/30" },
  private: { label: "Private", dot: "bg-zinc-400", ring: "text-zinc-600 dark:text-zinc-300 bg-zinc-500/10 border-zinc-500/30" },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(date: string, approx?: boolean) {
  const [y, m, d] = date.split("-");
  const mon = m ? MONTHS[Number(m) - 1] : "";
  const s = d ? `${mon} ${Number(d)}, ${y}` : m ? `${mon} ${y}` : y;
  return approx ? `≈ ${s}` : s;
}

function daysSince(iso: string) {
  const start = new Date(iso + "T00:00:00");
  return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
}

function StatusBadge({ status, note }: { status: Status; note?: string }) {
  const s = STATUS[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium", s.ring)}>
      <span className="relative flex size-1.5">
        {status === "live" && <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", s.dot)} />}
        <span className={cn("relative inline-flex size-1.5 rounded-full", s.dot)} />
      </span>
      {note ?? s.label}
    </span>
  );
}

function LiveFor({ since }: { since: string }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(daysSince(since)), [since]);
  if (days === null) return null;
  if (days === 0) return <span className="font-semibold text-emerald-600 dark:text-emerald-400">live since today</span>;
  return (
    <span className="tabular-nums">
      live for <span className="font-semibold text-foreground">{days}</span> {days === 1 ? "day" : "days"}
    </span>
  );
}

function Stages({ stages }: { stages: Stage[] }) {
  return (
    <ol className="relative mt-1 flex flex-col gap-2 border-l border-border pl-4">
      {stages.map((s) => (
        <li key={s.label} className="relative text-xs">
          <span
            className={cn(
              "absolute -left-[21px] top-1 size-2.5 rounded-full border-2",
              s.done ? "border-foreground bg-foreground" : "border-muted-foreground/60 bg-background"
            )}
          />
          <span className={cn(s.done ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
          <span className="ml-2 text-muted-foreground tabular-nums">{fmt(s.date, s.approx)}</span>
        </li>
      ))}
    </ol>
  );
}

function ProjectTile({ p, highlight }: { p: Project; highlight: boolean }) {
  const [open, setOpen] = useState(false);
  const link = p.href ?? p.repo;
  return (
    <div
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:ring-2 hover:ring-muted",
        highlight && "ring-2 ring-primary/30"
      )}
    >
      <div className={cn("relative h-44 overflow-hidden bg-gradient-to-br", p.accent)}>
        <Visual kind={p.visual} />
        <div className="absolute right-3 top-3 flex gap-1.5">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[11px] text-white hover:bg-black">
              <Github aria-hidden className="size-3" /> Source
            </a>
          )}
          {p.store && (
            <a href={p.store} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[11px] text-white hover:bg-black">
               App Store <ArrowUpRight className="size-3" />
            </a>
          )}
          {p.play && (
            <a href={p.play} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[11px] text-white hover:bg-black">
              Google Play <ArrowUpRight className="size-3" />
            </a>
          )}
          {p.href && (
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[11px] text-white hover:bg-black">
              Visit <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold leading-tight">
              {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </h3>
            <p className="text-xs text-muted-foreground">{p.tagline}</p>
          </div>
          <StatusBadge status={p.status} note={p.statusNote} />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{p.description}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span>since {fmt(p.started.slice(0, 7))}</span>
          {p.liveSince && <LiveFor since={p.liveSince} />}
          {p.commits ? (
            <span className="tabular-nums">
              <span className="font-semibold text-foreground">{p.commits.toLocaleString()}</span> commits
            </span>
          ) : null}
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="self-start text-xs font-medium text-foreground/80 underline-offset-4 hover:underline"
          aria-expanded={open}
        >
          {open ? "Hide the journey" : `The journey · ${p.stages.filter((s) => s.done).length}/${p.stages.length} stages`}
        </button>
        {open && <Stages stages={p.stages} />}
        <div className="mt-auto flex flex-wrap gap-1 pt-1">
          {p.tags.map((t) => (
            <span key={t} className="h-6 rounded-md border border-border px-2 text-[11px] font-medium leading-6">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ label, title, blurb }: { label: string; title: string; blurb: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-y-4">
      <div className="flex w-full items-center">
        <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="z-10 rounded-xl border bg-primary px-4 py-1">
          <span className="text-sm font-medium text-background">{label}</span>
        </div>
        <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <div className="flex flex-col items-center gap-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">{title}</h2>
        <p className="text-balance text-muted-foreground">{blurb}</p>
      </div>
    </div>
  );
}

export function useAudience() {
  const [key, setKey] = useState<string | null>(null);
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("for")?.toLowerCase().trim();
    if (k) setKey(k.replace(/[^a-z0-9-]/g, "").slice(0, 32));
  }, []);
  if (!key) return null;
  const known = AUDIENCES[key];
  const name = known?.name ?? key.charAt(0).toUpperCase() + key.slice(1);
  return { key, name, line: known?.line, focus: known?.focus ?? [] };
}

export function AudienceBanner() {
  const a = useAudience();
  if (!a) return null;
  return (
    <BlurFade delay={DELAY}>
      <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/[0.03] p-4 text-sm">
        <Sparkles className="mt-0.5 size-4 shrink-0" />
        <p className="text-pretty">
          <span className="font-semibold">Hi {a.name} team.</span>{" "}
          <span className="text-muted-foreground">
            {a.line ?? "Thanks for stopping by. Everything below is real, shipped work, and every project has its own story behind the “journey” link."}
          </span>
        </p>
      </div>
    </BlurFade>
  );
}

export function Work() {
  const a = useAudience();
  const groups = useMemo(() => {
    if (!a?.focus.length) return GROUPS;
    const score = (p: Project) => p.focus.filter((f) => a.focus.includes(f)).length;
    return GROUPS.map((g) => ({ ...g, projects: [...g.projects].sort((x, y) => score(y) - score(x)) })).sort(
      (g1, g2) => Math.max(...g2.projects.map(score)) - Math.max(...g1.projects.map(score))
    );
  }, [a]);

  return (
    <div className="flex flex-col gap-20">
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id === "research" ? "research" : g.id} className="flex flex-col gap-y-8">
          <BlurFade delay={DELAY * (11 + gi)}>
            <SectionHeader label={g.label} title={g.title} blurb={g.blurb} />
          </BlurFade>
          <div className="mx-auto grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {g.projects.map((p, i) => (
              <BlurFade key={p.slug} delay={DELAY * (12 + gi) + i * 0.05} className="h-full">
                <ProjectTile p={p} highlight={!!a?.focus.length && p.focus.some((f) => a.focus.includes(f))} />
              </BlurFade>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
