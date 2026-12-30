import { ArrowDown, ArrowUpRight, Clock3 } from "lucide-react";
import { assessmentGroups } from "@/lib/assessments";
import { NextStep, Overview } from "@/components/services/Overview";
import s from "@/components/services/services.module.css";

export const metadata = {
  title: "Mental health assessments",
  description: "Choose a five-minute self-assessment about stress, sleep, mood, parenting and more. Explore NuroSpark’s counselling services for personal support.",
};

export default function Assessments() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Overview label="Mental health assessments" title={<>How are you <em>feeling?</em></>} photo="assessments"
          intro="Take five minutes to check in with yourself. Choose the topic that feels most relevant and answer a few questions about your recent experiences.">
          <div className={s.actions}>
            <a className="ns-button filled" href="#assignment-list">Choose a topic <ArrowDown size={18} /></a>
          </div>
        </Overview>
        <section id="assignment-list" className={s.assessments}>
          <div className={s.sectionIntro}>
            <h2 className={s.heading}>Self-assessments</h2>
            <p>Each link opens a questionnaire on NuroSpark. These tools are for reflection only and cannot provide a diagnosis.</p>
          </div>
          {assessmentGroups.map(group => (
            <section key={group.label} className={s.assessmentGroup}>
              <h3 className="kicker">{group.label}</h3>
              <ul>
                {group.topics.map(({ id, title, intro }) =>
                  <li key={id}>
                    <a href={`https://www.nurospark.com/assessment/start/${id}`}>
                      <div>
                        <h4>{title}</h4>
                        <p>{intro}</p>
                      </div>
                      <span className={s.time}><Clock3 size={16} aria-hidden="true" /> 5 min</span>
                      <span className={s.visit}>Start <ArrowUpRight size={18} aria-hidden="true" /></span>
                    </a>
                  </li>
                )}
              </ul>
            </section>
          ))}
        </section>
        <NextStep title="Would you like to talk?" label="Find a counsellor" href="/counsellors" />
      </div>
    </main>
  );
}
