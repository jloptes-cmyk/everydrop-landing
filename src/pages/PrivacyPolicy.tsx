const DS = {
  cream: "#fffaf7",
  warmDark: "#342c30",
  mutedMauve: "#88777e",
  blushPink: "#ef8fab",
  softLine: "#eadde2",
};

export default function PrivacyPolicy() {
  return (
    <div style={{ background: DS.cream, minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 80px" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: DS.blushPink, textDecoration: "none", fontSize: 14, fontWeight: 600, marginBottom: 32 }}>
            ← Back to Every Drop
          </a>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: DS.warmDark, letterSpacing: "-0.03em", margin: "0 0 8px" }}>Privacy Policy</h1>
          <p style={{ color: DS.mutedMauve, fontSize: 14, margin: 0 }}>Last updated: July 26, 2026</p>
        </div>

        <div style={{ color: DS.warmDark, lineHeight: 1.75, fontSize: 15 }}>
          <Section title="1. Introduction">
            <p>Every Drop ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Every Drop mobile application and related services (collectively, the "Service").</p>
            <p>We understand that breastfeeding and pumping data is deeply personal. We treat your health information with the utmost care and will never sell it, share it for advertising, or use it in any way that compromises your trust.</p>
          </Section>

          <Section title="2. Information We Collect">
            <SubHeading>Information you provide directly</SubHeading>
            <ul>
              <li>Account information: name, email address, and authentication credentials via Manus OAuth</li>
              <li>Baby information: your baby's name and date of birth (optional)</li>
              <li>Feeding data: pump output, breastfeeding sessions, bottle feeding records, and session notes</li>
              <li>Health tracking data: medications, supplements, dosage schedules, and flange sizes</li>
              <li>Equipment information: pump models and accessories you track</li>
              <li>Goals and preferences: feeding goals, daily session targets, and notification preferences</li>
            </ul>
            <SubHeading>Information collected automatically</SubHeading>
            <ul>
              <li>Device information: device type, operating system version, and app version</li>
              <li>Usage data: features used, screens visited, and session frequency (no content is read)</li>
              <li>Crash reports and performance data to help us improve the app</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use your information solely to provide and improve the Service:</p>
            <ul>
              <li>To display your feeding history, progress charts, and weekly reflections</li>
              <li>To generate AI-powered weekly reflection summaries from your anonymised session data</li>
              <li>To send you optional reminders and notifications you have enabled</li>
              <li>To generate consultant reports you choose to share with your lactation consultant</li>
              <li>To improve app features and fix bugs based on aggregated, anonymised usage patterns</li>
              <li>To process subscription payments via RevenueCat</li>
            </ul>
            <p>We do <strong>not</strong> use your health data for advertising, profiling, or any purpose unrelated to providing the Service.</p>
          </Section>

          <Section title="4. Data Storage and Security">
            <p>Your data is stored on secure servers provided by Manus. We use industry-standard encryption in transit (TLS) and at rest. Access to your data is restricted to systems and personnel necessary to operate the Service.</p>
            <p>Sessions logged while your device is offline are stored locally on your device using IndexedDB and are synced to our servers when connectivity is restored. Local data is encrypted by your device's operating system.</p>
          </Section>

          <Section title="5. Data Sharing">
            <p>We do not sell, rent, or trade your personal information. We share data only in the following limited circumstances:</p>
            <ul>
              <li><strong>Service providers:</strong> We use Manus for authentication and cloud infrastructure, and RevenueCat for subscription management. These providers are contractually bound to protect your data and use it only to provide their services to us.</li>
              <li><strong>AI processing:</strong> When you generate a weekly reflection, anonymised session statistics (not your name or baby's name) are sent to an AI language model to generate the reflection text. No personally identifiable information is included.</li>
              <li><strong>Consultant reports:</strong> Reports are only shared when you explicitly choose to share them. We do not share your data with any healthcare provider without your direct action.</li>
              <li><strong>Legal requirements:</strong> We may disclose information if required by law or to protect the rights and safety of our users.</li>
            </ul>
          </Section>

          <Section title="6. Children's Privacy">
            <p>The Service is intended for use by adults (parents and caregivers). We do not knowingly collect personal information from children under the age of 13. If you believe we have inadvertently collected such information, please contact us immediately at privacy@everydrop.app.</p>
            <p>Information about your baby (name, date of birth) is collected solely to personalise your experience and is treated with the same protections as your own personal information.</p>
          </Section>

          <Section title="7. Your Rights">
            <p>Depending on your location, you may have the following rights regarding your personal information:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of the data we hold about you</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information via the app's Profile settings</li>
              <li><strong>Deletion:</strong> Request deletion of your account and all associated data by contacting privacy@everydrop.app</li>
              <li><strong>Export:</strong> Download your feeding data in CSV format via Settings → Data → Export</li>
              <li><strong>Portability:</strong> Receive your data in a machine-readable format</li>
              <li><strong>Opt-out:</strong> Disable notifications and AI reflection generation at any time in Settings</li>
            </ul>
          </Section>

          <Section title="8. Data Retention">
            <p>We retain your data for as long as your account is active. If you delete your account, we will delete your personal data within 30 days, except where retention is required by law. Anonymised, aggregated data may be retained indefinitely for product improvement purposes.</p>
          </Section>

          <Section title="9. Third-Party Services">
            <p>The Service integrates with the following third-party services, each governed by their own privacy policies:</p>
            <ul>
              <li><strong>Manus OAuth</strong> — authentication provider (<a href="https://manus.im/privacy" style={{ color: DS.blushPink }}>manus.im/privacy</a>)</li>
              <li><strong>RevenueCat</strong> — subscription management (<a href="https://www.revenuecat.com/privacy" style={{ color: DS.blushPink }}>revenuecat.com/privacy</a>)</li>
            </ul>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. We will notify you of significant changes via the app or by email. Your continued use of the Service after changes are posted constitutes your acceptance of the updated policy.</p>
          </Section>

          <Section title="11. Contact Us">
            <p>If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:</p>
            <p><strong>Every Drop</strong><br />Email: <a href="mailto:privacy@everydrop.app" style={{ color: DS.blushPink }}>privacy@everydrop.app</a></p>
          </Section>
        </div>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: `1px solid ${DS.softLine}`, display: "flex", gap: 16 }}>
          <a href="/privacy" style={{ color: DS.blushPink, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Privacy Policy</a>
          <a href="/terms" style={{ color: DS.mutedMauve, fontSize: 13, textDecoration: "none" }}>Terms of Service</a>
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
