import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use — ClaimWatch',
  description: 'ClaimWatch terms of use: personal tracking tool, not a law firm and not legal advice. Subscriptions, lifetime purchase, and disclaimers.',
  alternates: { canonical: 'https://www.codcompass.com/apps/claimwatch/terms' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="/apps/claimwatch/support"><span className="mark">W</span>ClaimWatch</a>
        <h1>Terms of Use</h1>
        <p className="updated">Last updated: December 27, 2026</p>
        <p className="intro">These Terms of Use govern your use of ClaimWatch on iPhone. By using ClaimWatch, you agree to these terms.</p>
      </header>
      <section>
        <h2><span className="num">1.</span>Not a law firm. Not legal advice.</h2>
        <p>ClaimWatch is a personal reminder and tracking tool, not a law firm, attorney, or settlement administrator. Nothing in the app or on this page constitutes legal advice, an assessment of eligibility, or representation of any kind.</p>
      </section>
      <section>
        <h2><span className="num">2.</span>Always verify with official sources</h2>
        <p>Class action settlement deadlines, eligibility rules, claim forms, and payout amounts are set by the court and the official settlement administrator. Always verify them against the official notice you received before filing.</p>
        <p>ClaimWatch does not bundle or verify a settlement database and is not responsible for missed deadlines, inaccurate entries, or rejected claims.</p>
      </section>
      <section>
        <h2><span className="num">3.</span>Your entries and estimates</h2>
        <p>You are responsible for the accuracy of the claim details you enter, including deadlines, official links, and estimated amounts. Estimated amounts are personal notes only and are not guaranteed payouts.</p>
      </section>
      <section>
        <h2><span className="num">4.</span>Subscriptions and lifetime purchase</h2>
        <p>ClaimWatch Pro unlocks unlimited tracked claims, early reminder windows (30, 14, and 3 days), and 14-column CSV payout ledger export. Free use tracks up to 3 claims with 7-day and 1-day reminders, on-device notice auto-fill, Claim ID vault, and .ics calendar export.</p>
        <p>Yearly subscription: $19.99 per year in the U.S. storefront with a 7-day free trial for eligible new subscribers. Payment is charged to your Apple Account. The subscription renews automatically unless canceled at least 24 hours before the end of the current period; manage or cancel in iPhone Settings → your name → Subscriptions.</p>
        <p>Lifetime: $34.99 one-time purchase (U.S. storefront). It unlocks the same Pro features and is not a subscription.</p>
        <p>Refunds for App Store purchases are handled by Apple at reportaproblem.apple.com. Prices in other storefronts may vary.</p>
      </section>
      <section>
        <h2><span className="num">5.</span>Apple Standard EULA</h2>
        <p>To the extent permitted by applicable law, your use of the app is also governed by Apple's Standard Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).</p>
      </section>
      <section>
        <h2><span className="num">6.</span>Disclaimer of warranties and limitation of liability</h2>
        <p>The app is provided “as is” and “as available” without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, the developer is not liable for indirect, incidental, or consequential damages, or for any loss arising from reliance on reminders, deadlines, or entries in the app.</p>
        <p>Nothing in these terms limits liability that cannot legally be limited.</p>
      </section>
      <section>
        <h2><span className="num">7.</span>Changes and contact</h2>
        <p>We may update these terms from time to time and update the date above.</p>
        <p>Questions about these terms? Email <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>.</p>
      </section>
      <footer><span><a href="/apps/claimwatch/privacy">Privacy Policy</a></span><span><a href="/apps/claimwatch/support">Support</a></span></footer>
    </main>
  );
}
