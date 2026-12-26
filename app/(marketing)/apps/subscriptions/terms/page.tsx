import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use — CodCompass',
  description: 'CodCompass Terms of Use: what the app does, subscriptions, trials, billing, refunds and disclaimers.',
  alternates: { canonical: 'https://codcompass.com/apps/subscriptions/terms' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="https://codcompass.com"><span className="mark">C</span>CodCompass</a>
        <h1>Terms of Use</h1>
        <p className="updated">Last updated: December 25, 2026</p>
    <p>These terms govern your use of CodCompass for iPhone. By using the app you agree to them. If you use the app through the App Store, Apple's standard Licensed Application End User License Agreement also applies.</p>
      </header>
      <section>
        <h2><span className="num">1.</span>What CodCompass does</h2>
        <p>CodCompass helps you keep a list of recurring subscriptions, find charges in statements you provide, see what they cost, and follow step-by-step instructions to cancel them yourself.</p>
      </section>
      <section>
        <h2><span className="num">2.</span>We do not cancel subscriptions for you</h2>
        <p>CodCompass is a tracking and guidance tool. It shows you where to go and what to tap, and it keeps track of your progress. It does not sign in to your accounts, contact services on your behalf or cancel anything for you. A cancellation is only complete once the service confirms it to you. The cancellation email template only drafts a request that you review and send yourself.</p>
      </section>
      <section>
        <h2><span className="num">3.</span>Information may change</h2>
        <p>Cancellation steps, links, prices and free trials are provided for general guidance and can change at any time without notice. Service names and logos are trademarks of their respective owners; CodCompass is not affiliated with or endorsed by any of them.</p>
        <p>“Saved” amounts are estimates based on the prices you recorded and the dates you marked a subscription as cancelled. They are not a promise of future savings.</p>
      </section>
      <section>
        <h2><span className="num">4.</span>Subscriptions, trials and billing</h2>
        <p>Pro is available as a weekly, monthly or yearly auto-renewable subscription, or as a one-time Lifetime purchase. A trial applies only if Apple shows it before you confirm. Check the offer duration and first billing date there. Remove Ads is a one-time purchase.</p>
        <p>Apple charges your account at confirmation or after an applicable free trial. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. You can manage or cancel in iPhone Settings → Apple ID → Subscriptions or with the Manage subscription link in the app. Prices shown in the app come from the App Store and may vary by region and taxes.</p>
      </section>
      <section>
        <h2><span className="num">5.</span>Refunds</h2>
        <p>All purchases are handled by Apple. Refund requests are reviewed by Apple under the App Store rules; we cannot issue refunds directly. If something is not working, email <a href="mailto:support@codcompass.com">support@codcompass.com</a> and we will try to help.</p>
      </section>
      <section>
        <h2><span className="num">6.</span>Acceptable use</h2>
        <p>You may use CodCompass for your personal subscription tracking. You may not resell, redistribute, reverse engineer or misuse the app, its guide library or its content. The guide library is provided for reference and may not be scraped or republished.</p>
      </section>
      <section>
        <h2><span className="num">7.</span>Disclaimers</h2>
        <p>The app is provided “as is” and “as available”. To the maximum extent permitted by law, we disclaim all warranties, express or implied, including fitness for a particular purpose. We do not warrant that guides, links or reminders are error-free, complete or uninterrupted. Always confirm a cancellation directly with the service and keep any confirmation you receive.</p>
      </section>
      <section>
        <h2><span className="num">8.</span>Limitation of liability</h2>
        <p>To the maximum extent permitted by law, we are not liable for indirect, incidental or consequential damages, or for charges you incur from a subscription you forgot or failed to cancel. Nothing in these terms limits rights you have under consumer law that cannot be excluded.</p>
      </section>
      <section>
        <h2><span className="num">9.</span>Privacy</h2>
        <p>Our Privacy Policy explains what stays on your device and how Apple and Google process purchase and ad data. It is part of these terms.</p>
      </section>
      <section>
        <h2><span className="num">10.</span>Changes and contact</h2>
        <p>We may update these terms; the date at the top will change and material changes will be shown in the app. Continued use after a change means you accept the updated terms.</p>
        <p>Contact: <a href="mailto:support@codcompass.com">support@codcompass.com</a>.</p>
      </section>
      <footer><span><a href="/apps/subscriptions/privacy">Privacy Policy</a></span></footer>
    </main>
  );
}
