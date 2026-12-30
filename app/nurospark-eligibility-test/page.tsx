import Link from "next/link";
import { ArrowUpRight, Clock3, ListChecks } from "lucide-react";
import { NextStep, Overview, Questions } from "@/components/services/Overview";
import s from "@/components/services/services.module.css";

export const metadata = {
  title: "Psychology eligibility test",
  description: "Find a possible path in psychology with NuroSpark’s free 25-question career assessment. Learn what the test covers and how to start.",
};

const topics = [
  ["Self-awareness", "Notice how you respond to your own thoughts and feelings."],
  ["Psychology awareness", "Apply what you know about behaviour to familiar situations."],
  ["Empathy and communication", "Consider how you listen and respond when someone opens up."],
  ["Life transformation", "Reflect on your willingness to learn and adapt to change."],
  ["Situational judgement", "Choose what you would do in a difficult conversation."],
];

export default function EligibilityTest() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Overview label="Free eligibility test" title={<>Is psychology <em>for you?</em></>} photo="learning"
          intro="Explore how your interests and the way you relate to others might fit a career in psychology. Get a personal recommendation and the option of a free guidance call.">
          <div className={s.meta}>
            <span className={s.time}><Clock3 size={17} /> 12–15 minutes</span>
            <span className={s.time}><ListChecks size={19} /> 25 questions</span>
          </div>
          <div className={s.actions}>
            <a className="ns-button filled" href="https://www.nurospark.com/start-free-assessment">Start free assessment <ArrowUpRight size={18} /></a>
            <Link className={s.inline} href="/courses">Browse courses <ArrowUpRight size={17} /></Link>
          </div>
        </Overview>
        <section className={s.split}>
          <div>
            <span className="kicker">Inside the assessment</span>
            <h2 className={s.heading}>Five short <em>sections.</em></h2>
            <p className={s.copy}>Each section has five questions. Think about what you usually do, even if it differs from what you wish you would do.</p>
          </div>
          <ol className={s.sequence}>
            {topics.map(([title, body], i) => (
              <li key={title}>
                <span aria-hidden="true">0{i + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <Questions title="Before you start" items={[
          ["Do I need a psychology degree?", "No. You can take the assessment while exploring psychology for the first time, as a student or when considering a career change."],
          ["Is there a fee?", "The career assessment and the follow-up guidance call are free. Each course has its own fees and entry requirements."],
          ["What does the result mean?", "Your result suggests a career direction to explore. Use it as a starting point for a conversation with an adviser. Admission to a course is a separate step."],
          ["Where do I take the test?", "Choose Start free assessment to open the questionnaire on NuroSpark. You’ll be asked for contact details to receive your recommendation."],
        ]} />
        <NextStep title="Talk it through with us." href="/contact-us" label="Contact admissions" />
      </div>
    </main>
  );
}
