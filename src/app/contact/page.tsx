import ContactForm from "@/components/contact-form";
import FaqAccordion from "@/components/faq-accordion";
import PageHeader from "@/components/page-header";
import { school } from "@/data/school";
import { formatTime } from "@/lib/school-day";

const faqs = [
  {
    question: "What happens if a parent does not pick their child up on time?",
    answer: "Pickup is any time until 6:30 PM. After 6:30 PM, our staff will reach out to the parent(s) and wait until their arrival, and there is a one-time $45 late pickup fee for that day.",
  },
  {
    question: "How fast can I enroll my child?",
    answer: "Come into the center or fill out our enrollment form online and we will get things started.",
  },
];

export const metadata = {
  title: "Contact | All Star Kids Academy",
  description:
    "Get in touch with All Star Kids Academy. Visit us at 4518 Covington Hwy, Decatur, GA 30035 or call (404) 284-2327.",
};

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rule py-4">
      <p className="label text-ink-soft">{label}</p>
      <div className="mt-1 break-words text-[18px] font-bold">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const { address } = school;
  return (
    <main>
      <PageHeader
        title="Contact"
        lede="Call, write, or come by. We are at 4518 Covington Hwy in Decatur."
      />

      <section className="rule">
        <div className="wrap grid gap-10 py-10 md:grid-cols-2 md:gap-14 md:py-14">
          <div className="min-w-0">
            <InfoRow label="Address">
              <a href={school.mapUrl} className="underline underline-offset-4">
                {address.street}
                <br />
                {address.city}, {address.state} {address.zip}
              </a>
            </InfoRow>
            <InfoRow label="Phone">
              <a href={school.phone.href} className="underline underline-offset-4">
                {school.phone.display}
              </a>
            </InfoRow>
            <InfoRow label="Email">
              <a href={`mailto:${school.email}`} className="underline underline-offset-4">
                {school.email}
              </a>
            </InfoRow>
            <InfoRow label="Hours">
              <p>
                Monday to Friday, {formatTime(school.opens)} to {formatTime(school.closes)}
              </p>
              <p className="text-ink-soft">Closed weekends and public holidays</p>
            </InfoRow>

            <iframe
              src="https://maps.google.com/maps?q=4518+Covington+Hwy,+Decatur,+GA+30035&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="260"
              style={{ border: "2px solid var(--color-ink)", borderRadius: 8, display: "block", width: "100%", maxWidth: "100%" }}
              className="mt-6"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing All Star Kids Academy"
            />
          </div>

          <div className="min-w-0">
            <h2 className="text-[28px] font-extrabold leading-tight">Send us a message</h2>
            <div id="contact-form" className="mt-5 scroll-mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="rule">
        <div className="wrap py-10 md:py-14">
          <h2 className="label mb-5">Questions parents ask</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </main>
  );
}
