import Link from "next/link";
import CookieSettings from "../components/CookieSettings";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for QuikToolkit — Free Online Tools",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="text-gray-400 hover:text-gray-600 text-sm">← Home</Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-8">Last updated: December 2026</p>

        <div className="prose text-gray-600 space-y-6">

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Introduction</h2>
            <p>Welcome to QuikToolkit (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We operate the website quiktoolkit.com. This Privacy Policy explains how we collect, use and protect your information when you use our website.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Data Controller</h2>
            <p>Data Controller: QuikToolkit. QuikToolkit is operated as an independent web service. Contact: <a href="mailto:contact@quiktoolkit.com" className="text-blue-500 hover:underline">contact@quiktoolkit.com</a></p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Data We Collect</h2>
            <p>QuikToolkit is designed to work entirely in your browser. We do not collect, store or transmit any files or data you process using our tools. All processing happens locally on your device.</p>
            <p className="mt-2">If you click Accept on the cookie banner, we collect limited anonymous usage data through Vercel Analytics (anonymised — no personal identifiers stored) including pages visited, browser type, country of origin, and referring website. If you use our contact form, we receive your name, email address, and message content.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Cookies</h2>
            <p>We use cookies for advertising purposes, but only if you click Accept on the cookie banner. If you click Decline, or make no choice, Google AdSense and Vercel Analytics are not loaded. Your choice is saved in your browser. Google AdSense uses advertising cookies to serve ads based on your prior visits to this website or other websites.</p>
            <p className="mt-2">You can change your choice at any time: <CookieSettings className="text-blue-500 hover:underline" /></p>
            <p className="mt-2">You can opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" className="text-blue-500 hover:underline">Google Ads Settings</a>.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Advertising</h2>
            <p>QuikToolkit uses Google AdSense to display advertisements. Google AdSense uses cookies and web beacons to serve ads based on prior visits to this website or other websites. You may opt out of personalised advertising by visiting Google&apos;s Ads Settings at <a href="https://www.google.com/settings/ads" className="text-blue-500 hover:underline">https://www.google.com/settings/ads</a>. For more information about how Google uses data when you use our site, visit <a href="https://www.google.com/policies/privacy/partners/" className="text-blue-500 hover:underline">https://www.google.com/policies/privacy/partners/</a></p>
            <p className="mt-3">
              <a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                How Google uses data when you use our partners&apos; sites or apps
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Your Rights</h2>
            <p>You have the right to opt out of personalised advertising at any time. Visit <a href="https://www.google.com/settings/ads" className="text-blue-500 hover:underline">https://www.google.com/settings/ads</a> to manage your Google ad personalisation settings. If you are in the European Economic Area, you also have rights under GDPR including the right to access, correct, or delete personal data we hold about you. Contact us at <a href="mailto:contact@quiktoolkit.com" className="text-blue-500 hover:underline">contact@quiktoolkit.com</a> to exercise these rights.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Third Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Google AdSense</strong> — for displaying advertisements</li>
              <li><strong>Vercel Analytics</strong> — for anonymous usage statistics</li>
              <li><strong>Vercel</strong> — for website hosting</li>
            </ul>
            <p className="mt-2">These services have their own privacy policies which govern their use of your data.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">8. Data Security &amp; Browser-Based Processing</h2>
            <p>All files you upload to our tools are processed entirely in your browser and are never sent to our servers. We do not store any of your files or personal documents. All file processing tools (PDF tools, image tools) operate entirely within your browser.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">9. Children&apos;s Privacy</h2>
            <p>Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify users by updating the date at the top of this page.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">11. Contact</h2>
            <p>If you have any questions about this Privacy Policy please contact us at: <a href="mailto:contact@quiktoolkit.com" className="text-blue-500 hover:underline">contact@quiktoolkit.com</a>. Data Controller: QuikToolkit.</p>
          </section>

        </div>
      </div>
    </main>
  );
}
