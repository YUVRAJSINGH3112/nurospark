import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LeadButton } from "@/components/LeadButton";
import { NextStep, Overview, Portrait } from "@/components/services/Overview";
import { counsellors } from "@/lib/counsellors";
import s from "@/components/services/services.module.css";

export const metadata = {
  title: "About us",
  description: "Learn how NuroSpark brings psychology into the classroom through case studies, live teaching and guidance from practising counsellors.",
};

const teaching = [
  ["Understand behaviour", "Explore how emotions and experience shape what people do, from a child adjusting to school to a couple struggling to communicate."],
  ["Practise in class", "Work through case studies with a teacher. Decide which questions to ask, listen to another perspective and discuss what you might try next."],
  ["Find your field", "Talk with mentors about the skills you want to build and the roles you’re considering. Ask about practical training and placement support for your course."],
];

const faculty = counsellors.filter(person => [20, 19, 1, 3].includes(person.id));

export default function AboutUs() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Overview label="About NuroSpark" title={<>Psychology for <em>everyday life.</em></>}
          intro="We teach psychology through the conversations people have at home, in schools and at work. Our counsellors also offer one-to-one support for people who want to talk." photo="support">
          <div className={s.actions}>
            <Link className="ns-button filled" href="/courses">Explore courses <ArrowUpRight size={18} /></Link>
            <Link href="/counsellors" className={s.inline}>Meet our counsellors <ArrowUpRight size={17} /></Link>
          </div>
        </Overview>
        <section className={s.split} data-reveal>
          <div>
            <span className="kicker">Our approach</span>
            <h2 className={s.heading}>How we <em>teach.</em></h2>
            <p className={s.copy}>Our goal is to make it easier to use what you learn. We bring situations from Indian families, classrooms and workplaces into live discussions.</p>
            <LeadButton kind="demo" className={s.inline}>Request a free demo <ArrowUpRight size={18} /></LeadButton>
          </div>
          <ol className={s.sequence}>
            {teaching.map(([title, body], i) => (
              <li key={title}>
                <span aria-hidden="true">0{i + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <section id="faculty" className={s.teachers} data-reveal>
          <span className="kicker">Course faculty</span>
          <h2 className={s.heading}>Meet your <em>teachers.</em></h2>
          <ul className={s.faculty}>
            {faculty.map(person => (
              <li key={person.id}>
                <Link href={`/counsellor/${person.slug}`}>
                  <Portrait person={person} />
                  <span>{person.name}<small>{person.role}</small></span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <NextStep title="Which path suits you?" label="Take the eligibility test" href="/nurospark-eligibility-test" />
      </div>
    </main>
  );
}
