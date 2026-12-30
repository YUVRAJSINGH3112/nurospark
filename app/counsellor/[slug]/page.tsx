import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Portrait } from "@/components/services/Overview";
import { counsellors } from "@/lib/counsellors";
import s from "@/components/services/services.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return counsellors.map(({ slug }) => ({ slug }));
}

async function getProfile(params: Props["params"]) {
  const { slug } = await params;
  return counsellors.find(person => person.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const person = await getProfile(params);
  return { title: person.name + " · " + person.role, description: person.approach };
}

export default async function Profile({ params }: Props) {
  const person = await getProfile(params);
  const details = [
    ["Areas of practice", person.focus],
    ["Languages", person.languages.join(", ")],
    ["Experience", person.years + " years"],
    ["Education", person.qualification],
  ];

  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Link className={s.back} href="/counsellors#counsellor-list"><ArrowLeft size={17} /> All counsellors</Link>
        <section className={s.profile}>
          <Portrait person={person} large />
          <div>
            <span className="kicker">{person.role}</span>
            <h1 className={s.title}>{person.name}</h1>
            <p className={s.intro}>{person.approach}</p>
            <dl className={s.facts}>
              {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <a href={`https://www.nurospark.com/counsellor/${person.slug}`} className="ns-button filled">
              Continue to booking <ArrowUpRight size={19} />
            </a>
            <p className={s.note}>Select “Book Session” on the NuroSpark profile to request your appointment.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
