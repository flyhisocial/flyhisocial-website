import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What flyhisocial.com collects when you contact FlyHi Social, how we use it, and how to have it corrected or deleted.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="1 January 2027"
      intro="This page covers flyhisocial.com, run by FlyHi Social in Bhubaneswar. We collect only what we need to answer you, and we do not sell it or use it for advertising.">
      <h2>What we collect</h2>
      <ul>
        <li><b>When you send an enquiry or ask for a call.</b> Your name, the email or phone number you give, what you are interested in, your message and the time you sent it.</li>
        <li><b>When you use the free AI copy checker.</b> The web address you enter. We read that public page to score it. If the page blocks us, we fetch it through a page reader service called Jina AI, which receives the web address only.</li>
        <li><b>When you share your details on our links page.</b> Your name, the phone number or email you give, your company and your note, and whose visiting card you scanned.</li>
        <li><b>When you apply for an internship.</b> Your name, phone or WhatsApp number, city, the role, your experience, when you can work and any link to your work you add. We keep it for up to one year so we can call you for events, and delete it sooner if you ask.</li>
        <li><b>On our links page.</b> Which button was tapped and where the link came from, such as Instagram or a QR code. These counts do not identify you.</li>
        <li><b>Technical records.</b> Your internet address is used for a few minutes to stop spam. Our hosting company also keeps short-term server logs to run and protect the site.</li>
      </ul>
      <h2>Cookies</h2>
      <p>This website sets no advertising or tracking cookies. Your browser keeps one small note, until you close the tab, so the opening animation plays only once.</p>
      <h2>How we use your details</h2>
      <p>To reply to you, prepare a quotation and do the work you ask for. We will not add you to a marketing list because you sent an enquiry.</p>
      <h2>Who handles it</h2>
      <p>The website runs on Vercel, enquiries reach us through n8n, our automation tool, and link counts and details shared on our links page or careers page are stored with Supabase in Mumbai. Some of these companies may process data outside India. If you write to us on WhatsApp or by email, WhatsApp or Google handles that message under its own policy.</p>
      <h2>How long we keep it</h2>
      <p>We keep an enquiry for as long as we are discussing or doing work with you. Invoices and payment records are kept for as long as tax law requires. You can ask us to delete an enquiry at any time.</p>
      <h2>Your choices</h2>
      <p>You can ask what we hold about you, have it corrected or deleted, or withdraw your permission. Use any contact below and tell us the name and number or email you used.</p>
      <h2>Children</h2>
      <p>Our services are for businesses and organisers. If you are under 18, please ask a parent or guardian to contact us.</p>
      <h2>Our other products</h2>
      <p>
        FaceFind, Event Desk, Live Q&amp;A, Live Studio and Sports Live handle different information, so each has its own policy:{" "}
        <a href="https://facefind.flyhisocial.com/legal">FaceFind</a>, <a href="https://events.flyhisocial.com/privacy">Event Desk</a>,{" "}
        <a href="https://qa.flyhisocial.com/privacy">Live Q&amp;A</a>, <a href="https://studio.flyhisocial.com/privacy">Live Studio</a> and{" "}
        <a href="https://sports.flyhisocial.com/privacy">Sports Live</a>.
      </p>
    </LegalPage>
  );
}
