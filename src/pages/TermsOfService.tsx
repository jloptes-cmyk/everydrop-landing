const DS = {
  cream: "#fffaf7",
  warmDark: "#342c30",
  mutedMauve: "#88777e",
  blushPink: "#ef8fab",
  softLine: "#eadde2",
};

export default function TermsOfService() {
  return (
    <div style={{ background: DS.cream, minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 80px" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: DS.blushPink, textDecoration: "none", fontSize: 14, fontWeight: 600, marginBottom: 32 }}>
            ← Back to Every Drop
          </a>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: DS.warmDark, letterSpacing: "-0.03em", margin: "0 0 8px" }}>Terms of Service</h1>
          <p style={{ color: DS.mutedMauve, fontSize: 14, margin: 0 }}>Last updated: July 26, 2026</p>
        </div>

        <div style={{ color: DS.warmDark, lineHeight: 1.75, fontSize: 15 }}>
          <Section title="1. Acceptance of Terms">
            <p>By downloading, installing, or using Every Drop (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not use the Service.</p>
            <p>These Terms constitute a legally binding agreement between you and Every Drop. Please read them carefully.</p>
          </Section>

          <Section title="2. Description of Service">
            <p>Every Drop is a breastfeeding and pumping companion application that helps parents track feeding sessions, monitor progress, manage medications and equipment, and receive AI-generated weekly reflections. The Service is available on iOS and Android devices.</p>
            <p><strong>Important:</strong> Every Drop is a personal tracking tool, not a medical device. The information provided by the app, including AI-generated reflections and progress summaries, is for informational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional or lactation consultant for medical guidance.</p>
          </Section>

          <Section title="3. Account Registration">
            <p>To use the Service, you must create an account using Manus OAuth authentication. You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.</p>
            <p>You must be at least 18 years old to create an account. By creating an account, you represent that you meet this age requirement.</p>
          </Section>

          <Section title="4. Subscriptions and Payments">
            <p>Every Drop offers both a free tier and a premium subscription ("Every Drop Premium"). Premium features include AI Weekly Reflections, Consultant Reports, and additional analytics.</p>
            <SubHeading>Subscription terms</SubHeading>
            <ul>
              <li>Subscriptions are billed in advance on a monthly or annual basis, or as a one-time lifetime purchase</li>
              <li>Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current billing period</li>
              <li>You can manage and cancel your subscription in your device's App Store or Google Play account settings</li>
              <li>Refunds are subject to the refund policies of Apple App Store or Google Play Store</li>
              <li>Prices may change with reasonable notice; continued use after a price change constitutes acceptance</li>
            </ul>
            <SubHeading>Free tier</SubHeading>
            <p>The free tier includes session logging, basic progress tracking, medication and equipment management, and schedule management. Premium features require an active subscription.</p>
          </Section>

          <Section title="5. Acceptable Use">
            <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:</p>
            <ul>
              <li>Use the Service in any way that violates applicable laws or regulations</li>
              <li>Attempt to gain unauthorised access to any part of the Service or its related systems</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
              <li>Use the Service to transmit harmful, offensive, or unlawful content</li>
              <li>Interfere with or disrupt the integrity or performance of the Service</li>
            </ul>
          </Section>

          <Section title="6. Health Information Disclaimer">
            <p>Every Drop is not a medical device and is not intended to diagnose, treat, cure, or prevent any medical condition. The app is a personal tracking and journaling tool.</p>
            <p>AI-generated weekly reflections are based on your logged data and are intended to be encouraging and informative. They are not medical assessments. If you have concerns about your milk supply, your baby's feeding, or your health, please consult a qualified lactation consultant, midwife, or physician.</p>
            <p>Consultant reports generated by the app are intended to supplement, not replace, professional consultations. Always share reports with a qualified professional who can interpret them in the context of your full health history.</p>
          </Section>

          <Section title="7. Intellectual Property">
            <p>The Service, including its design, code, content, and AI-generated reflections, is owned by Every Drop and protected by intellectual property laws. You are granted a limited, non-exclusive, non-transferable licence to use the Service for personal, non-commercial purposes.</p>
            <p>Your personal data (feeding logs, notes, photos) remains your property. You grant us a limited licence to process and store it solely to provide the Service.</p>
          </Section>

          <Section title="8. Limitation of Liability">
            <p>To the maximum extent permitted by applicable law, Every Drop shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service, including but not limited to loss of data, loss of revenue, or personal injury.</p>
            <p>Our total liability to you for any claims arising from the Service shall not exceed the amount you paid for the Service in the twelve months preceding the claim.</p>
          </Section>

          <Section title="9. Termination">
            <p>You may terminate your account at any time by contacting us at support@everydrop.app. We may suspend or terminate your account if you violate these Terms.</p>
            <p>Upon termination, your right to use the Service ceases immediately. We will delete your personal data within 30 days of account termination, subject to legal retention requirements.</p>
          </Section>

          <Section title="10. Changes to Terms">
            <p>We may update these Terms from time to time. We will notify you of material changes via the app or by email at least 14 days before they take effect. Your continued use of the Service after changes take effect constitutes your acceptance of the updated Terms.</p>
          </Section>

          <Section title="11. Governing Law">
            <p>These Terms are governed by and construed in accordance with applicable law. Any disputes arising from these Terms or the Service shall be resolved through good-faith negotiation, and if unresolved, through binding arbitration.</p>
          </Section>

          <Section title="12. Contact">
            <p>For questions about these Terms, please contact us:</p>
            <p><strong>Every Drop</strong><br />Email: <a href="mailto:support@everydrop.app" style={{ color: DS.blushPink }}>support@everydrop.app</a></p>
          </Section>
        </div>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: `1px solid ${DS.softLine}`, display: "flex", gap: 16 }}>
          <a href="/privacy" style={{ color: DS.mutedMauve, fontSize: 13, textDecoration: "none" }}>Privacy Policy</a>
          <a href="/terms" style={{ color: DS.blushPink, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Terms of Service</a>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#342c30", letterSpacing: "-0.02em", margin: "0 0 12px" }}>{title}</h2>
      <div style={{ color: "#342c30" }}>{children}</div>
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <p style={{ fontWeight: 600, color: "#342c30", margin: "16px 0 6px" }}>{children}</p>;
}

