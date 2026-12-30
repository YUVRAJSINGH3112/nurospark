import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Story, Journey } from "@/components/mind/Story";
import { Field } from "@/components/mind/Field";
import { CourseExplorer } from "@/components/CourseExplorer";
import { LeadButton } from "@/components/LeadButton";
import { Counts } from "@/components/Counts";
import "./home.css";

function Discover(){
  return <section className="discover" id="discover">
    <div className="ns-bound">
      <div className="hero-copy">
        <div className="kicker">
          <svg width="34" height="25" viewBox="0 0 34 25" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
            {[4,10,16,23,15,8,14,6,2].map((h,i)=><path key={i} d={`M${i*4+1} ${12.5-h/2}v${h}`}/>)}
          </svg>
          Psychology &amp; Counselling
        </div>
        <h1>Discover the<br/><em>Human Mind.</em></h1>
        <p>Learn practical psychology, build counselling skills, and turn your curiosity into a meaningful career.</p>
        <div className="hero-buttons">
          <Link href="/courses" className="ns-button filled">Explore Courses <ArrowUpRight size={20} strokeWidth={1.8}/></Link>
          <LeadButton className="ns-button outline" kind="demo"><Play size={16} strokeWidth={1.55} fill="currentColor"/> Free Demo</LeadButton>
        </div>
      </div>
      <div className="mind-poster" aria-hidden/>
    </div>
  </section>
}
function Challenge(){
  return <section id="challenge" className="full-chapter">
    <div className="ns-bound">
      <div className="story-copy right">
        <div className="kicker" data-reveal>02 &nbsp; / &nbsp; The challenge</div>
        <h2 data-reveal>When someone says<br/><em>“I’m fine.”</em></h2>
        <p data-reveal>Sometimes you sense there’s more to the story. Recognising distress, finding the words to ask and knowing when to listen all take practice.</p>
        <p data-reveal>For many people drawn to psychology, the hardest part is finding a place to practise those skills and a clear path into the field.</p>
      </div>
    </div>
  </section>
}
function Solution(){
  return <section id="solution" className="full-chapter">
    <div className="ns-bound">
      <div className="story-copy">
        <div className="kicker" data-reveal>03 &nbsp; / &nbsp; The NuroSpark approach</div>
        <h2 data-reveal>Find the words.<br/><em>Make a connection.</em></h2>
        <p data-reveal>In live classes, you’ll work through case studies with psychology instructors. Practise asking questions, read emotional cues and get feedback on how you listen.</p>
        <Link href="/about-us" className="text-link" data-reveal>About NuroSpark <ArrowRight size={18}/></Link>
      </div>
    </div>
  </section>
}
function Programs(){
  return <section id="programs" className="programs">
    <div className="ns-bound">
      <div className="kicker" data-reveal>05 &nbsp; / &nbsp; Explore programs</div>
      <h2 data-reveal>Find your <em>course.</em></h2>
      <CourseExplorer compact/>
      <div className="test-link">Unsure where to begin? <Link href="/nurospark-eligibility-test" className="text-link">Take the free eligibility test <ArrowUpRight size={17}/></Link></div>
    </div>
  </section>
}
function Impact(){
  return <section id="impact" className="impact">
    <div className="ns-bound">
      <div className="impact-grid">
        <div>
          <div className="kicker" data-reveal>06 &nbsp; / &nbsp; Real-world impact</div>
          <h2 data-reveal>Beyond the <em>classroom.</em></h2>
          <p data-reveal>Use your training to support students, understand families or approach a difficult conversation at work. Explore career paths in schools, community organisations and human resources.</p>
          <Counts/>
        </div>
        <div className="impact-photo"><Image data-parallax src="/courses/7176244.jpg" alt="" width={900} height={720} sizes="(max-width:760px) 88vw,44vw"/></div>
      </div>
      <div className="mentors" data-reveal>
        <div className="avatars">{["varnica-kotnala-singh.png","kriti-kamal.jpg","radhika-kapoor.jpg","kavita-menon.jpg"].map((name,i)=><Image key={name} src={"/people/"+name} alt={["Varnica Kotnala Singh","Kriti Kamal","Radhika Kapoor","Kavita Menon"][i]} width={62} height={62}/>)}</div>
        <div><h3>Meet your instructors</h3><p>Learn from clinical, counselling and child psychology specialists.</p></div>
        <Link href="/about-us#faculty" className="text-link">Meet the team <ArrowRight size={18}/></Link>
      </div>
      <figure data-reveal className="student-story">
        <blockquote>“The speaker explained complex topics in such simple language that I could immediately apply the learnings in my work life.”</blockquote>
        <figcaption>Sudha Bose <span>Participant in Breaking the Stress Cycle</span></figcaption>
      </figure>
    </div>
  </section>
}
function Begin(){
  return <section className="full-chapter begin" id="enrollSection">
    <div className="ns-bound">
      <div className="story-copy">
        <div className="kicker" data-reveal>07 &nbsp; / &nbsp; Get started</div>
        <h2 data-reveal>Your transformation<br/><em>begins here.</em></h2>
        <p data-reveal>Try a class for free, compare courses or speak to our admissions team about your goals.</p>
        <div className="hero-buttons">
          <LeadButton className="ns-button filled" kind="demo">Book a Free Demo <ArrowUpRight size={19}/></LeadButton>
          <Link href="/courses" className="ns-button outline">Explore Courses</Link>
        </div>
        <div className="begin-links">
          <LeadButton className="text-link" kind="enroll">Talk to admissions <ArrowRight size={16}/></LeadButton>
          <Link className="text-link" href="/counsellors">Find a counsellor <ArrowRight size={16}/></Link>
        </div>
      </div>
    </div>
  </section>
}
export default function Home(){
  return <main className="mind-story">
    <div className="backdrop"><Field/></div>
    <Story/><Discover/><Challenge/><Solution/><Journey/><Programs/><Impact/><Begin/>
  </main>
}