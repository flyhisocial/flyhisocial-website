import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using flyhisocial.com and for work done by FlyHi Social: quotations, payment, ownership, cancellation and liability.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of service" updated="27 December 2026"
      intro="These terms apply to this website and to work we do for you. If your quotation or agreement says something different, the quotation or agreement applies.">
      <h2>Quotations and prices</h2>
      <p>Prices on this website are in Indian rupees and are starting prices. GST is added where it applies. Your final scope, price and dates are the ones in the written quotation you approve before work starts.</p>
      <h2>Payment</h2>
      <p>For website and app projects we take 50% to start and 50% on handover, unless your quotation says otherwise. Monthly services are billed as stated in your quotation. Fees charged by others, such as domains, hosting, advertising and message charges, are extra unless the quotation includes them.</p>
      <h2>Changes and approvals</h2>
      <p>Work outside the agreed scope is quoted separately before we do it. Dates depend on receiving your content, access and approvals on time.</p>
      <h2>Cancellation and refunds</h2>
      <p>You can cancel a project in writing at any time. You pay for the work done up to that day and for costs we have already committed to for you, such as equipment or crew bookings. If your advance is more than that, we return the balance. Event dates can carry their own cancellation terms, which will be in your quotation.</p>
      <h2>Ownership</h2>
      <p>Once you have paid in full, the final code, designs and content we made for you are yours. Our own reusable tools, and fonts, stock images or software from others, stay under their own licences.</p>
      <h2>Your content</h2>
      <p>You confirm that you have the right to use the text, logos, photos, music and data you give us, and permission from the people shown in them.</p>
      <h2>Free AI copy checker</h2>
      <p>The score is an estimate from writing patterns. It is not proof that a person or an AI wrote the text. Please check only public pages, and do not use the tool to overload a website.</p>
      <h2>Liability</h2>
      <p>We are responsible for doing our work with care. We are not responsible for failures of services we do not control, such as internet, power, hosting or social media platforms. Except where the law does not allow a limit, our total liability for a project is limited to the amount you paid us for it.</p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of India, with courts in Bhubaneswar, Odisha.</p>
    </LegalPage>
  );
}
