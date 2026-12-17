"use client";

import { cn } from "@/lib/utils";

/* Small looping scenes shown at the top of each project card. Pure CSS motion,
   so they run inside sandboxed previews and stay off under reduced motion. */

function Chat({ lines, dark }: { lines: { me?: boolean; t: string }[]; dark?: boolean }) {
  return (
    <div className={cn("absolute inset-0 flex flex-col justify-end gap-1.5 p-4", dark ? "bg-[#17212b]" : "bg-[#e6ebee]")}>
      {lines.map((l, i) => (
        <div
          key={i}
          className={cn(
            "v-pop max-w-[78%] rounded-2xl px-3 py-1.5 text-[11px] leading-snug shadow-sm",
            l.me ? "self-end rounded-br-md" : "self-start rounded-bl-md",
            dark
              ? l.me ? "bg-[#2b5278] text-white" : "bg-[#182533] text-white/90"
              : l.me ? "bg-[#effdde] text-zinc-800" : "bg-white text-zinc-800"
          )}
          style={{ animationDelay: `${i * 0.9}s` }}
        >
          {l.t}
        </div>
      ))}
    </div>
  );
}

function Grade() {
  return (
    <div className="absolute inset-0 flex gap-3 bg-[#f5f4ef] p-4">
      <div className="flex flex-1 flex-col gap-1.5 rounded-lg bg-white p-3 shadow-sm">
        <div className="text-[9px] font-semibold uppercase text-zinc-400">Task 1 · Email</div>
        {[92, 80, 96, 70, 88, 60].map((w, i) => (
          <div key={i} className="v-type h-1.5 rounded bg-zinc-200" style={{ width: `${w}%`, animationDelay: `${i * 0.35}s` }} />
        ))}
      </div>
      <div className="flex w-[42%] flex-col gap-1.5">
        {[["Content", 9], ["Vocabulary", 9], ["Readability", 8], ["Task", 9]].map(([k, v], i) => (
          <div key={k as string} className="v-pop flex items-center justify-between rounded-md bg-white px-2 py-1 text-[10px] shadow-sm" style={{ animationDelay: `${2 + i * 0.4}s` }}>
            <span className="text-zinc-500">{k}</span>
            <span className="font-semibold text-indigo-600">{v}</span>
          </div>
        ))}
        <div className="v-pop mt-auto rounded-md bg-indigo-600 px-2 py-1.5 text-center text-[11px] font-semibold text-white" style={{ animationDelay: "3.8s" }}>
          Likely CLB 9
        </div>
      </div>
    </div>
  );
}

function Orbit() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#312e81_0%,#0b0b1a_70%)]">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_30px_8px_rgba(252,211,77,.6)]" />
      {[{ s: 70, d: 8, c: "bg-sky-400", z: 10 }, { s: 120, d: 14, c: "bg-rose-400", z: 12 }, { s: 170, d: 22, c: "bg-emerald-400", z: 8 }].map((o, i) => (
        <div key={i} className="v-spin absolute left-1/2 top-1/2 rounded-full border border-white/15" style={{ width: o.s, height: o.s, marginLeft: -o.s / 2, marginTop: -o.s / 2, animationDuration: `${o.d}s` }}>
          <div className={cn("absolute -top-1 left-1/2 rounded-full", o.c)} style={{ width: o.z, height: o.z }} />
        </div>
      ))}
    </div>
  );
}

function Room() {
  const msgs = [
    { who: "Lead", c: "bg-emerald-500", t: "Task: fix the signup bug" },
    { who: "Builder", c: "bg-sky-500", t: "Patch ready, 3 files changed" },
    { who: "Checker", c: "bg-amber-500", t: "1 test fails on Android" },
    { who: "Mehrdad", c: "bg-zinc-700", t: "Fix it, then ship ✓" },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-1.5 bg-[#0f1f1c] p-4">
      {msgs.map((m, i) => (
        <div key={i} className="v-pop flex items-center gap-2 text-[11px] text-white/90" style={{ animationDelay: `${i * 0.9}s` }}>
          <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-semibold text-white", m.c)}>{m.who}</span>
          <span>{m.t}</span>
        </div>
      ))}
    </div>
  );
}

function Terminal({ lines }: { lines: string[] }) {
  return (
    <div className="absolute inset-0 bg-[#1c1917] p-4 font-mono text-[10.5px] leading-relaxed text-orange-100/90">
      {lines.map((l, i) => (
        <div key={i} className="v-pop whitespace-nowrap" style={{ animationDelay: `${i * 0.7}s` }}>
          <span className="text-orange-400">{l.startsWith(">") ? "" : "› "}</span>
          {l}
        </div>
      ))}
    </div>
  );
}

function Pulse() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-1 bg-gradient-to-br from-rose-500 via-pink-500 to-red-500">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} className="v-bar w-1.5 rounded-full bg-white/80" style={{ animationDelay: `${(i % 8) * 0.12}s`, height: 18 + ((i * 37) % 40) }} />
      ))}
      <div className="absolute bottom-3 left-4 flex gap-1.5 text-[10px] font-medium text-white">
        {["curious", "calm", "honest"].map((e, i) => (
          <span key={e} className="v-pop rounded-full bg-white/20 px-2 py-0.5" style={{ animationDelay: `${1 + i * 0.6}s` }}>{e}</span>
        ))}
      </div>
    </div>
  );
}

export function Visual({ kind }: { kind: string }) {
  switch (kind) {
    case "vazne":
      return (
        <video src="./vazne.mp4" poster="./vazne.png" autoPlay loop muted playsInline className="absolute inset-0 size-full object-cover object-top" />
      );
    case "celtip":
      return <Grade />;
    case "galaxy":
      return <Orbit />;
    case "room":
      return <Room />;
    case "delegate":
      return <Terminal lines={["split: research → Gemini", "split: draft → Claude", "split: images → ChatGPT", "hand-offs written ✓"]} />;
    case "emotion":
      return <Pulse />;
    case "drive":
      return <Chat lines={[{ me: true, t: "📎 film-4k.mkv · 18.2 GB" }, { t: "Uploading to Drive… 100%" }, { t: "▶ Stream link ready" }]} />;
    case "video":
      return <Chat dark lines={[{ me: true, t: "▶ 0:24 clip" }, { t: "Found the source 🎯" }, { t: "Full video · 41:07 ↗" }]} />;
    case "playlist":
      return <Chat lines={[{ me: true, t: "/import @music_channel" }, { t: "Found 312 songs" }, { t: "♪ Playlist ready on Spotify" }]} />;
    case "rag":
      return (
        <Chat
          dark
          lines={[
            { me: true, t: "How do we approve a big deletion?" },
            { t: "Only Mehrdad approves it, alone, with a fresh code." },
            { t: "Source: SOP · Hard rules §1" },
          ]}
        />
      );
    case "gaberil":
      return (
        <div className="absolute inset-0 flex flex-col justify-center gap-3 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 px-5 font-mono text-[11px]">
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {[["kobala", "count?"], ["valure", "values?"], ["F", "F"], ["cin", "five?"]].map(([w, g], i) => (
              <span key={w} className="v-pop flex flex-col" style={{ animationDelay: `${0.3 + i * 0.5}s` }}>
                <span className="text-amber-200">{w}</span>
                <span className="text-[9px] text-stone-400">{g}</span>
              </span>
            ))}
          </div>
          <span className="v-pop text-[10px] text-stone-300" style={{ animationDelay: "2.6s" }}>structure ✓ · spelling ✓ · meaning ?</span>
        </div>
      );
    case "lieyer":
      return (
        <div className="absolute inset-0 grid grid-cols-2 gap-2 bg-[#212121] p-4 text-[11px]">
          <div className="flex flex-col justify-center gap-1.5">
            <span className="text-[9px] uppercase text-zinc-400">Model wrote</span>
            <span className="v-pop rounded-xl bg-[#303030] px-2.5 py-1.5 text-white" style={{ animationDelay: ".3s" }}>Thursday, 7:20 a.m.</span>
          </div>
          <div className="flex flex-col justify-center gap-1.5">
            <span className="text-[9px] uppercase text-zinc-400">Voice said</span>
            <span className="v-pop rounded-xl bg-[#303030] px-2.5 py-1.5 text-white ring-2 ring-red-500" style={{ animationDelay: "1.4s" }}>Friday evening</span>
          </div>
        </div>
      );
    case "rip":
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#f4efe4] px-5 text-center font-serif text-stone-900">
          <span className="text-[9px] uppercase tracking-[0.3em] text-stone-500">Toronto Edition · Est. 2026</span>
          <span className="text-xl font-bold leading-none tracking-tight">Rest In Print</span>
          <span className="h-px w-3/4 bg-stone-400" />
          <span className="v-pop text-[11px] italic" style={{ animationDelay: ".4s" }}>agent-7b, beloved process</span>
          <span className="v-pop text-[10px] text-stone-600" style={{ animationDelay: "1.3s" }}>exited 0 · survived by 3 forks</span>
          <span className="v-pop mt-1 rounded bg-stone-900 px-2 py-0.5 font-mono text-[9px] text-stone-100" style={{ animationDelay: "2.3s" }}>POST /api/obituary · MCP · A2A</span>
        </div>
      );
    case "darkmatter":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_55%,#1e1b4b_0%,#05050f_75%)]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-950 shadow-[0_0_24px_6px_rgba(165,180,252,.45)]">dog</div>
          {[["cat", -78, -38], ["bone", 70, -44], ["leash", -88, 30], ["bark", 82, 34], ["puppy", -10, -62], ["walk", 6, 58]].map(([w, x, y], i) => (
            <span key={w as string} className="absolute left-1/2 top-1/2" style={{ transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))` }}>
              <span className="v-pop block font-mono text-[10px] text-indigo-200/70" style={{ animationDelay: `${0.4 + i * 0.45}s` }}>{w}</span>
            </span>
          ))}
          <span className="v-pop absolute bottom-3 left-4 font-mono text-[9px] text-indigo-300/80" style={{ animationDelay: "3.4s" }}>just below the firing threshold</span>
        </div>
      );
    case "trap":
      return (
        <div className="absolute inset-0 flex items-center justify-between bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-950 px-6">
          <span className="z-10 rounded-full bg-cyan-300/90 px-2.5 py-1 text-[10px] font-semibold text-slate-950">You</span>
          <div className="absolute inset-x-16 top-1/2 flex -translate-y-1/2 flex-col gap-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative h-px bg-cyan-200/25">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2">
                  <span className="v-pop block size-2 rounded-sm bg-cyan-300/80" style={{ animationDelay: `${0.4 + i * 0.5}s` }} />
                </span>
              </div>
            ))}
          </div>
          <span className="z-10 rounded-full bg-cyan-300/90 px-2.5 py-1 text-[10px] font-semibold text-slate-950">Them</span>
          <span className="absolute inset-x-0 bottom-3 text-center">
            <span className="v-pop inline-block whitespace-nowrap text-[10px] text-cyan-100/80" style={{ animationDelay: "2.4s" }}>no single path carries anything readable</span>
          </span>
        </div>
      );
    default:
      return null;
  }
}
