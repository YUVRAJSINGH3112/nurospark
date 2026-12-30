import { ArrowDown } from "lucide-react";
import { NextStep, Overview, Questions } from "@/components/services/Overview";
import { Directory } from "@/components/services/Directory";
import s from "@/components/services/services.module.css";

export const metadata = {
  title: "Counselling",
  description: "Find a NuroSpark counsellor by language or area of practice. Compare profiles and request a session with the person you choose.",
};

export default function Counselling() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Overview label="Counselling" title={<>A space to <em>be heard.</em></>} photo="counselling"
          intro="Find someone to talk to about what’s on your mind. Explore each counsellor’s approach and choose a language you feel comfortable speaking.">
          <div className={s.actions}>
            <a className="ns-button filled" href="#counsellor-list">Find a counsellor <ArrowDown size={18} /></a>
            <a className={s.inline} href="#how-it-works">How it works <ArrowDown size={16} /></a>
          </div>
        </Overview>
        <Directory />
        <div id="how-it-works">
          <Questions title="How it works" items={[
            ["How do I choose a counsellor?", "Start with what you’d like to discuss. You can search for a topic such as parenting or stress, select a preferred language and read each counsellor’s profile."],
            ["How do I request a session?", "Choose a profile and follow the booking link. On the NuroSpark booking page, select Book Session and enter your name, phone and email. Confirm the timing and fee with the team."],
            ["Can I attend remotely?", "NuroSpark offers video, audio and text-based sessions. Check with the team about your preferred format and availability."],
            ["Can I change counsellors?", "Yes. You can choose a different counsellor if you feel someone else would be a better fit. Contact the team if you need help making a change."],
          ]} />
        </div>
        <NextStep title="Need help choosing?" href="/contact-us" label="Contact the team" />
      </div>
    </main>
  );
}
