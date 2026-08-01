import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/SharedSections";
import { site } from "@/data/content";

const updated = "December 2025";

function LegalPage({ title, path, description, sections }) {
  return (
    <>
      <SEO title={title} path={path} description={description} />
      <PageHeader overline="Legal" title={title} description={`Last updated: ${updated}`}>
        <Breadcrumbs items={[{ label: title }]} />
      </PageHeader>
      <section className="py-20 px-6 md:px-12" data-testid="legal-content">
        <div className="max-w-3xl mx-auto space-y-10">
          {sections.map((s, i) => (
            <Reveal key={i} delay={i * 0.03}>
              {s.heading && <h2 className="font-serif text-2xl md:text-3xl font-medium text-brand-navy mb-4">{s.heading}</h2>}
              {s.body.map((p, j) => (
                <p key={j} className="text-slate-700 leading-relaxed mb-4">{p}</p>
              ))}
              {s.list && (
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  {s.list.map((li, k) => <li key={k}>{li}</li>)}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy"
    description="How Travel with MrSingh collects, uses and protects your personal information in line with GDPR."
    sections={[
      { heading: "Introduction", body: [`This Privacy Policy explains how Travel with MrSingh ("we", "us") collects, uses and protects your personal information when you use our website and services. We are committed to protecting your privacy in accordance with the GDPR and applicable data protection laws.`] },
      { heading: "Information We Collect", body: ["We may collect the following information when you contact us or book a consultation:"], list: ["Name and contact details (email, phone/WhatsApp)", "Information you voluntarily provide about your immigration situation", "Technical data such as IP address, browser type and usage data via cookies"] },
      { heading: "How We Use Your Information", body: ["We use your information to respond to enquiries, provide consultation and guidance, improve our services, and send updates where you have consented."] },
      { heading: "Legal Basis", body: ["We process your data based on your consent, the performance of a service you requested, and our legitimate interest in operating and improving our platform."] },
      { heading: "Data Sharing", body: ["We do not sell your personal data. We may share limited data with trusted service providers (e.g. analytics, hosting) strictly to operate the website."] },
      { heading: "Your Rights", body: ["Under GDPR you have the right to access, correct, delete or restrict processing of your data, and to withdraw consent at any time."], list: ["Right of access", "Right to rectification", "Right to erasure", "Right to data portability", "Right to object"] },
      { heading: "Data Retention", body: ["We retain personal data only for as long as necessary to fulfil the purposes described in this policy or as required by law."] },
      { heading: "Contact", body: [`For any privacy request, contact us at ${site.email}.`] },
    ]} />;
}

export function Terms() {
  return <LegalPage title="Terms & Conditions" path="/terms"
    description="The terms governing your use of the Travel with MrSingh website and consultation services."
    sections={[
      { heading: "Acceptance of Terms", body: ["By accessing this website and using our services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services."] },
      { heading: "Nature of Our Services", body: ["Travel with MrSingh provides immigration information, consultation, document guidance and application assistance only. We are an independent platform and are not affiliated with any government, embassy, visa office or immigration authority."] },
      { heading: "No Guarantee of Outcome", body: ["We do not and cannot guarantee the approval of any visa, permit or application. All decisions rest solely with the relevant authorities. Our role is to inform and guide."] },
      { heading: "User Responsibilities", body: ["You agree to provide accurate information and to use our guidance responsibly. You are solely responsible for the accuracy and legality of documents you submit to any authority."] },
      { heading: "Intellectual Property", body: ["All content on this website, including text, graphics and logos, is the property of Travel with MrSingh and may not be reproduced without permission."] },
      { heading: "Limitation of Liability", body: ["To the maximum extent permitted by law, we are not liable for any loss arising from decisions made by immigration authorities or from your use of the information provided."] },
      { heading: "Changes to Terms", body: ["We may update these terms from time to time. Continued use of the website constitutes acceptance of the revised terms."] },
      { heading: "Governing Law", body: ["These terms are governed by the applicable laws of Greece and the European Union."] },
    ]} />;
}

export function Disclaimer() {
  return <LegalPage title="Disclaimer" path="/disclaimer"
    description="Important disclaimer regarding the independent, non-governmental nature of Travel with MrSingh."
    sections={[
      { heading: "Independent Platform", body: ["Travel with MrSingh is an independent immigration information and consultation platform."] },
      { heading: "No Government Affiliation", body: ["We are not affiliated with any government, embassy, visa office, or immigration authority. We do not represent, and are not endorsed by, any official body."] },
      { heading: "Decisions Rest With Authorities", body: ["All decisions regarding visas, permits and immigration matters remain solely with the relevant authorities. We provide information and guidance only and cannot influence or guarantee any outcome."] },
      { heading: "Information Accuracy", body: ["Immigration rules change frequently. While we strive to provide accurate and up-to-date information, we make no warranties about completeness or accuracy. Always verify with official sources before making decisions."] },
      { heading: "Professional Advice", body: ["Our consultations provide general guidance based on experience and are not a substitute for formal legal advice. For legal matters, consult a licensed professional."] },
    ]} />;
}

export function CookiePolicy() {
  return <LegalPage title="Cookie Policy" path="/cookie-policy"
    description="How Travel with MrSingh uses cookies and similar technologies, in line with Google and GDPR guidelines."
    sections={[
      { heading: "What Are Cookies", body: ["Cookies are small text files stored on your device that help websites function and understand how visitors use them."] },
      { heading: "How We Use Cookies", body: ["We may use cookies for the following purposes:"], list: ["Essential cookies required for the website to function", "Analytics cookies to understand usage (e.g. Google Analytics)", "Preference cookies to remember your settings"] },
      { heading: "Managing Cookies", body: ["You can control and delete cookies through your browser settings. Disabling some cookies may affect website functionality."] },
      { heading: "Third-Party Cookies", body: ["Some cookies may be set by third-party services such as analytics or embedded content. These are governed by the respective providers' policies."] },
      { heading: "Consent", body: ["By continuing to use our website, you consent to our use of cookies as described in this policy."] },
    ]} />;
}

export function RefundPolicy() {
  return <LegalPage title="Refund Policy" path="/refund-policy"
    description="Our professional refund policy for consultation services at Travel with MrSingh."
    sections={[
      { heading: "Overview", body: ["This Refund Policy applies to paid consultation services once online payment becomes available. We aim to be fair and transparent."] },
      { heading: "Before Your Consultation", body: ["If you cancel at least 24 hours before your scheduled consultation, you may be eligible for a full refund or free rescheduling."] },
      { heading: "After Your Consultation", body: ["As consultations deliver information and guidance in real time, completed consultations are generally non-refundable."] },
      { heading: "Rescheduling", body: ["We are happy to reschedule your consultation once, free of charge, provided you give reasonable notice."] },
      { heading: "No Guarantee Clause", body: ["Refunds are not provided based on visa outcomes, as all decisions rest with the relevant authorities and are outside our control."] },
      { heading: "How to Request", body: [`To request a refund or reschedule, contact us at ${site.email} with your booking details.`] },
    ]} />;
}
