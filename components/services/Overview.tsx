import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Counsellor } from "@/lib/counsellors";
import s from "./services.module.css";

interface OverviewProps {
  label: string;
  title: ReactNode;
  intro: string;
  photo: "support" | "counselling" | "learning" | "assessments";
  children?: ReactNode;
}

export function Overview({ label, title, intro, photo, children }: OverviewProps) {
  return (
    <section className={s.hero}>
      <div>
        <span className="kicker">{label}</span>
        <h1 className={s.title}>{title}</h1>
        <p className={s.intro}>{intro}</p>
        {children}
      </div>
      <div className={s.picture} data-image={photo}>
        <div>
          <Image fill priority data-parallax={photo === "counselling" ? undefined : ""} src={`/services/${photo}.webp`} alt="" sizes="(max-width: 760px) 89vw, 43vw" />
        </div>
        <svg className={s.orbit} viewBox="0 0 500 400" aria-hidden="true">
          <ellipse cx="250" cy="200" rx="297" ry="136" transform="rotate(-29 250 200)" />
          <circle cx="34" cy="361" r="5" />
          <path d="M432 14Q433 34 453 35Q433 36 432 56Q431 36 411 35Q431 34 432 14Z" />
        </svg>
      </div>
    </section>
  );
}

export function Portrait({ person, large = false }: { person: Counsellor; large?: boolean }) {
  const initials = person.name.replace(/^(Mrs|Ms|Mr|Dr)\. /, "").split(" ").map(part => part[0]).join("");
  return (
    <span aria-hidden="true" className={large ? s.largePortrait : s.avatar}>
      {person.photo
        ? <Image src={`/people/${person.photo}`} alt="" width={large ? 480 : 160} height={large ? 480 : 160} />
        : initials}
    </span>
  );
}

export function Questions({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className={s.split} data-reveal>
      <h2 className={s.heading}>{title}</h2>
      <div className={s.questions}>
        {items.map(([question, answer]) =>
          <details key={question}>
            <summary>{question}<Plus aria-hidden="true" size={19} /></summary>
            <p>{answer}</p>
          </details>
        )}
      </div>
    </section>
  );
}

export function NextStep({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <aside className={s.next} data-reveal>
      <h2 className={s.heading}>{title}</h2>
      <Link className="ns-button filled" href={href}>{label} <ArrowUpRight size={19} aria-hidden="true" /></Link>
    </aside>
  );
}
