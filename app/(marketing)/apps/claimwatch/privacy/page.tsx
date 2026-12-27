import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — ClaimWatch',
  description: 'ClaimWatch privacy policy: no accounts, no ads, no analytics, no tracking. All claims and reminders stay on your iPhone.',
  alternates: { canonical: 'https://www.codcompass.com/apps/claimwatch/privacy' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="/apps/claimwatch/support"><span className="mark">W</span>ClaimWatch</a>
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated: December 27, 2026</p>
        <p className="intro">ClaimWatch is a personal settlement-claim deadline tracker for iPhone. It has no account system, no ads, and no analytics. Everything you enter stays on your device.</p>
      </header>
      <section>
        <h2><span className="num">1.</span>The short version</h2>
        <p>ClaimWatch does not collect, transmit, or store personal data on any server operated by us. There are no accounts, third-party analytics, crash-reporting SDKs, or advertising SDKs.</p>
        <p>Your claim titles, filing deadlines, eligibility notes, official claim links, estimated amounts, and free-text notes stay on your iPhone.</p>
      </section>
      <section>
        <h2><span className="num">2.</span>Information stored on your device</h2>
        <p>The following information is created by you and stored locally on your iPhone using Apple's SwiftData framework and UserDefaults:</p>
        <p>• Claim records: settlement title, filing deadline, status, category, proof requirement, Claim / Notice ID, PIN, confirmation number, payout method, official URL, estimated and actual payout amounts, payout check-in date, and your notes.<br />• Reminder settings: which lead days you chose before each deadline and optional payout check-in dates.<br />• App preferences and cached purchase status: reminder/notification preferences and whether ClaimWatch Pro is active.</p>
        <p>Optional notice photo scanning and text extraction run entirely on your device using Apple's Vision framework via Apple's system photo picker; images are processed in memory and never uploaded or stored.</p>
      </section>
      <section>
        <h2><span className="num">3.</span>Notifications</h2>
        <p>Deadline reminders are local notifications scheduled by iOS on your device using the dates you enter. They are not push notifications from a server. Notification content never leaves your phone.</p>
        <p>You can allow or revoke notifications at any time in iOS Settings → ClaimWatch. Reinstalled or deleted apps lose their pending reminders.</p>
      </section>
      <section>
        <h2><span className="num">4.</span>Links you choose to open</h2>
        <p>When you tap “Open Official Claim Site”, ClaimWatch opens the URL you entered in Safari. Once Safari opens that page, that website's own privacy policy applies. ClaimWatch does not send your claim entries to that website.</p>
      </section>
      <section>
        <h2><span className="num">5.</span>Purchases</h2>
        <p>ClaimWatch Pro subscriptions (yearly, with a 7-day free trial) and the one-time Lifetime purchase are processed by Apple through StoreKit. Apple handles payment and provides us with anonymous sales reports; we never see your payment card or Apple ID credentials.</p>
        <p>ClaimWatch reads your purchase status from StoreKit on the device to unlock Pro features and to restore purchases. You can manage or cancel subscriptions in your Apple Account settings.</p>
      </section>
      <section>
        <h2><span className="num">6.</span>No tracking and no advertising</h2>
        <p>ClaimWatch contains no advertising SDKs, does not use the advertising identifier (IDFA), and does not show App Tracking Transparency (ATT) prompts because it does not track you across other apps or websites.</p>
      </section>
      <section>
        <h2><span className="num">7.</span>Children's privacy</h2>
        <p>Because ClaimWatch collects no personal data, it does not knowingly collect personal information from children under 13.</p>
      </section>
      <section>
        <h2><span className="num">8.</span>Data deletion, changes, and contact</h2>
        <p>You can delete individual claims inside the app, or delete the app to remove all locally stored data from your device.</p>
        <p>If this policy changes, we will update the date at the top of this page.</p>
        <p>Questions about privacy? Email <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>.</p>
      </section>
      <footer><span><a href="/apps/claimwatch/terms">Terms of Use</a></span><span><a href="/apps/claimwatch/support">Support</a></span></footer>
    </main>
  );
}
