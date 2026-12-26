import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support — CodCompass',
  description: 'CodCompass support: contact, manage or cancel your subscription, restore purchases, ads and privacy options.',
  alternates: { canonical: 'https://codcompass.com/apps/subscriptions/support' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="https://codcompass.com"><span className="mark">C</span>CodCompass</a>
        <h1>Support</h1>
        <p className="updated">Last updated: December 25, 2026</p>
    <p>CodCompass is a subscription tracker for iPhone. If something is not working, or you have a question about your purchase or your data, start here — and email us if you still need help.</p>
      </header>
      <section>
        <h2>Contact us</h2>
        <p>Email <a href="mailto:support@codcompass.com">support@codcompass.com</a>. We usually reply within two business days. Please include your iPhone model, iOS version and the app version (Settings → About) so we can help faster.</p>
      </section>
      <section>
        <h2>Manage or cancel your CodCompass subscription</h2>
        <p>CodCompass Pro is billed by Apple, so cancellations are handled in iOS Settings: open <strong>Settings → [your name] → Subscriptions</strong>, select CodCompass, then tap <strong>Cancel Subscription</strong> (or turn off auto-renewal). You keep Pro until the end of the period you already paid for.</p>
        <p>Deleting the app does not cancel a subscription. If you started a 7-day free trial on the yearly plan, cancel at least 24 hours before the trial ends to avoid being charged.</p>
      </section>
      <section>
        <h2>Restore purchases</h2>
        <p>If you reinstalled the app or switched iPhones, open the paywall or Settings and tap <strong>Restore Purchases</strong>. Make sure you are signed in to the App Store with the same Apple ID you bought with. It can take a moment; if nothing appears, restart the app and try again.</p>
      </section>
      <section>
        <h2>Ads and privacy options</h2>
        <p>The free plan shows two ad placements. Pro subscribers and users who bought <strong>Remove Ads</strong> never see ads. If you are in the EEA, the UK or Switzerland, you can change or withdraw your ad consent at any time in <strong>Settings → Privacy options</strong>.</p>
        <p>Read the full Privacy Policy and Terms of Use.</p>
      </section>
      <section>
        <h2>Importing statements</h2>
        <p>You can add subscriptions by scanning a screenshot or PDF statement, importing a CSV file, or pasting text. Everything is read on your iPhone — nothing is uploaded. If a charge is not recognised, add it manually; you can edit the name, price and billing cycle before saving.</p>
      </section>
      <section>
        <h2>Reminders, calendar and widget</h2>
        <p>Reminders are local notifications scheduled on your iPhone. If you do not see them, check <strong>Settings → Notifications → CodCompass</strong> and make sure notifications are allowed. Calendar sync creates a calendar called “CodCompass renewals” and only edits events in that calendar. The Home Screen widget shows your next charge and what is left this month.</p>
      </section>
      <section>
        <h2>Delete your data</h2>
        <p>Your subscriptions, cancellation progress and settings are stored only on your iPhone. To remove everything, use <strong>Settings → Delete all subscriptions</strong> in the app, or delete the app from your device. Purchase records are held by Apple and can be restored with Restore Purchases.</p>
      </section>
      <section>
        <h2>Refunds</h2>
        <p>All purchases are processed by Apple. Refund requests are handled by Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>
      </section>
      <section>
        <h2>Disclaimer</h2>
        <p>CodCompass is an independent app and is not affiliated with, endorsed by, or sponsored by any of the services you track. Service names and cancellation steps in the guides are provided for convenience and can change; always confirm the final step with the service itself.</p>
      </section>
      <footer><span><a href="/apps/subscriptions/privacy">Privacy Policy</a></span><span><a href="/apps/subscriptions/terms">Terms of Use</a></span></footer>
    </main>
  );
}
