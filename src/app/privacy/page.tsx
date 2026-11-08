import Link from "next/link";
import LegalPage from "@/components/legal-page";

export const metadata = {
  title: "Privacy Policy | All Star Kids Academy",
  description: "How All Star Kids Academy collects, uses and protects information from families, callers and website visitors.",
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Your information" title="Privacy Policy" updated="November 9, 2026">
      <p>
        All Star Kids Academy is operated by Stock Up LLC, 4518 Covington Hwy, Decatur, GA 30035 (&quot;we&quot;, &quot;us&quot;).
        This policy explains what we collect when you visit our website, call us, text us or apply for enrollment, and how we use it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us, such as your name, phone number and email address.</li>
        <li>Information about your child that you share to ask about care or to enroll, such as age, program and start date.</li>
        <li>Phone calls and text messages with our center, including the number you call or text from.</li>
        <li>Basic website data such as pages visited, collected to keep the site working.</li>
      </ul>

      <h2>Phone calls</h2>
      <p>
        Calls to our center may be answered by an automated assistant so that our teachers can stay with the children.
        The assistant can answer questions about openings, book tours, take messages and connect you to a staff member.
        Calls are transcribed so that our director can follow up, and transcripts and caller numbers are stored securely and only seen by our staff.
        At the start of the call the assistant asks whether we may text you at the number you are calling from. We only text you if you say yes;
        if you do not, and the call drops, our director may call you back instead.
      </p>

      <h2>Enrollment, the family portal and payments</h2>
      <p>
        Applications, enrollment packets, e-signatures, daily updates, photos, messages and tuition payments are handled in our family portal,
        PlayroomOS, which is run for us by Square A2 LLC (Square A). It holds your child&apos;s enrollment, health, immunization, attendance and billing records for us.
        A Georgia Pre-K application requires your child&apos;s Social Security number; it is encrypted and only our director can see it.
        Classroom photos are shared only with families who gave photo consent. Card and bank details go directly to Stripe and are never stored by us.
        The portal has its own <a href="https://playroomos.com/privacy">privacy policy</a>, which covers it in more detail.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To answer your questions, schedule tours and process enrollment.</li>
        <li>To send the text messages you asked for, such as tour confirmations and replies to your questions.</li>
        <li>To run our center and meet childcare licensing requirements.</li>
      </ul>

      <h2>Text messages and your mobile information</h2>
      <p>
        Mobile information, including your phone number and your consent to receive texts, will never be shared or sold to third parties or lead generators.
        No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
        Text messaging originator opt-in data and consent will not be shared with any third parties.
      </p>
      <p>
        You can stop texts at any time by replying STOP. See our <Link href="/terms">Terms and SMS Terms</Link> for details.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We use trusted service providers to run our phone, texting, enrollment and website systems. They process information only on our behalf
        and may not use it for their own purposes. We may also share information when required by law or by childcare licensing authorities.
        We do not sell personal information.
      </p>

      <h2>Children&apos;s information</h2>
      <p>
        Information about children comes from their parents or guardians. We never share details about an enrolled child or family with callers
        we cannot verify. Our website is meant for parents and guardians, not for children.
      </p>

      <h2>Cookies</h2>
      <p>
        This website uses only the cookies needed to run it and to remember a form you are filling in. We do not use advertising cookies or sell
        browsing data.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        Sensitive information is encrypted and access is limited to staff who need it. We keep information only as long as we need it to serve
        your family or as the law requires. Georgia childcare licensing rules require us to keep some children&apos;s records for a set time after a child
        leaves. If a security incident affects your information, we will tell you as the law requires.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your information, or to stop contacting you, by calling (404) 284-2327 or emailing{" "}
        <a href="mailto:info@allstarkidsacademyga.com">info@allstarkidsacademyga.com</a>.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top of this page. See also our <Link href="/terms">Terms and SMS Terms</Link>.</p>
    </LegalPage>
  );
}
