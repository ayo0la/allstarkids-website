import Link from "next/link";
import LegalPage from "@/components/legal-page";

export const metadata = {
  title: "Terms and SMS Terms | All Star Kids Academy",
  description: "Website terms and text messaging terms for All Star Kids Academy.",
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="The fine print" title="Terms and SMS Terms" updated="November 9, 2026">
      <p>
        These terms cover the All Star Kids Academy website and text messages from our center. All Star Kids Academy is operated by
        Stock Up LLC, 4518 Covington Hwy, Decatur, GA 30035.
      </p>

      <h2>Text messaging program</h2>
      <p>
        <strong>Program name:</strong> All Star Kids Academy Family Messages.
      </p>
      <p>
        <strong>What you will receive:</strong> replies to your questions, tour confirmations and reminders, enrollment updates and
        follow-ups from our director about your inquiry. We do not send marketing texts through this program.
      </p>
      <p>
        <strong>How you join:</strong> when you call us, our assistant asks: &quot;In case we get cut off, is it okay if I text you at this number?&quot;
        You join only if you say yes. Your first text confirms it and explains HELP and STOP. You can also join by texting us first. Consent to texts is never required to tour or enroll.
      </p>
      <p>
        <strong>Message frequency varies</strong> based on your inquiry, usually no more than a few messages per week.
        Message and data rates may apply.
      </p>
      <p>
        <strong>To stop:</strong> Reply STOP to any message to unsubscribe. We will send one message confirming you are unsubscribed and no
        more after that. <strong>For help:</strong> Reply HELP, call us at (404) 284-2327 or email{" "}
        <a href="mailto:info@allstarkidsacademyga.com">info@allstarkidsacademyga.com</a>.
      </p>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
      <p>
        Your mobile information is handled as described in our <Link href="/privacy">Privacy Policy</Link>. It is never shared or sold for
        marketing.
      </p>

      <h2>Phone calls</h2>
      <p>
        Calls to our center may be answered by an automated assistant and transcribed so our staff can follow up. If you ask, it tells you it is an automated assistant, and you can ask to speak with a
        staff member at any time. In an emergency, hang up and call 911.
      </p>

      <h2>Applications, tours and enrollment</h2>
      <p>
        Submitting an application, booking a tour or joining a waitlist does not guarantee a spot; enrollment is confirmed only by our director.
        Applications, enrollment packets and payments are handled in our family portal, PlayroomOS, and its{" "}
        <a href="https://playroomos.com/terms">terms of service</a> also apply when you use it.
      </p>

      <h2>Electronic signatures</h2>
      <p>
        When you sign enrollment documents online you agree to sign electronically. Your electronic signature has the same effect as a handwritten one
        under the federal ESIGN Act and Georgia&apos;s Uniform Electronic Transactions Act. Ask us for a paper copy of anything you signed.
      </p>

      <h2>Tuition and payments</h2>
      <p>
        Tuition, fees, due dates and refund rules are set out in your enrollment agreement. Online payments are processed by Stripe under its terms.
      </p>

      <h2>Using this website</h2>
      <p>
        Information on this site, including programs, hours and availability, is provided in good faith and may change. Enrollment is
        confirmed only by our director. Please do not submit information about another family without their permission.
      </p>

      <h2>Limits</h2>
      <p>
        This website is provided &quot;as is&quot;. To the extent the law allows, we are not liable for indirect losses from using it. Nothing on this site is
        medical advice.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Georgia, and disputes will be handled in courts in DeKalb County, Georgia.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: (404) 284-2327 or <a href="mailto:info@allstarkidsacademyga.com">info@allstarkidsacademyga.com</a>.
      </p>
    </LegalPage>
  );
}
