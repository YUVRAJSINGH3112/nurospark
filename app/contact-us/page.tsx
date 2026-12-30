import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import s from "@/components/services/services.module.css";

export const metadata = {
  title: "Contact us",
  description: "Speak to the NuroSpark team about course dates, admissions, fees or counselling sessions. Find our Noida office and contact details.",
};

export default function Contact() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <div className={s.contact}>
          <section>
            <span className="kicker">Contact us</span>
            <h1 className={s.title}>Let’s <em>talk.</em></h1>
            <p className={s.intro}>Ask about a course, check fees or get help choosing a counsellor. You can call, email or send a message.</p>
            <address className={s.channels}>
              <div>
                <Phone aria-hidden="true" />
                <div><h2>Call us</h2>
                  <p><a href="tel:+919220391856">+91 92203 91856</a></p>
                  <p><a href="tel:+919205688302">+91 92056 88302</a> (office)</p>
                </div>
              </div>
              <div>
                <Mail aria-hidden="true" />
                <div><h2>Email</h2>
                  <p><a href="mailto:wecare@nurospark.com">wecare@nurospark.com</a></p>
                  <p><a href="mailto:hello@nurospark.com">hello@nurospark.com</a></p>
                </div>
              </div>
              <div>
                <MapPin aria-hidden="true" />
                <div><h2>Noida office</h2><p>D-09, Sector 3, Noida 201301</p><p>Please call before visiting.</p></div>
              </div>
              <div>
                <Clock3 aria-hidden="true" />
                <div><h2>Office hours</h2><p>Monday to Sunday</p><p>9:30 am – 6:30 pm IST</p></div>
              </div>
            </address>
          </section>
          <section className={s.enquiry}>
            <h2 className={s.heading}>Send a message</h2>
            <p className={s.note}>Use this form for general enquiries. Please leave out private health information.</p>
            <LeadForm kind="contact" />
          </section>
        </div>
      </div>
    </main>
  );
}
