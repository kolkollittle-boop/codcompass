import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support — ClaimWatch',
  description: 'ClaimWatch support: how to find settlement deadlines, fix reminders, restore purchases, and cancel subscriptions.',
  alternates: { canonical: 'https://www.codcompass.com/apps/claimwatch/support' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="/apps/claimwatch/support"><span className="mark">W</span>ClaimWatch</a>
        <h1>Support</h1>
        <p className="updated">Last updated: December 27, 2026</p>
        <p className="intro">Need help with ClaimWatch or a purchase? Email us and we usually reply within 2 business days: <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a></p>
      </header>
      <section>
        <h2><span className="num">1.</span>Where do I find my settlement deadline?</h2>
        <p>Check the mailed or emailed notice you received from the settlement administrator. It lists your claim ID, eligibility rules, filing deadline, and official claim form website. You can tap “Paste Notice” or “Scan Photo” in Add Claim to extract these fields on-device. ClaimWatch does not publish a settlement database; always verify details with the official administrator.</p>
      </section>
      <section>
        <h2><span className="num">2.</span>Why didn't I get a reminder?</h2>
        <p>Deadline reminders fire for claims in To File status with a deadline in the future, at 9:00 AM local time on the reminder days you selected (7 and 1 days free; 30, 14, and 3 days with Pro). Submitted claims can also schedule an optional 9:00 AM Payout Check-In reminder.</p>
        <p>Go to the Settings tab to confirm notification Status is “Allowed”, and tap “Resync Reminders”. You can also tap “Send Test Notification” to verify a notification arrives in 5 seconds.</p>
      </section>
      <section>
        <h2><span className="num">3.</span>How do I restore a purchase?</h2>
        <p>Tap “Restore Purchases” on the Pro screen or in Settings. Make sure you are signed in to the same Apple Account used for the original purchase.</p>
      </section>
      <section>
        <h2><span className="num">4.</span>How do I cancel my subscription or request a refund?</h2>
        <p>Cancel in iPhone Settings → your name → Subscriptions. Deleting the app does not cancel a subscription. Apple handles refunds at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>
      </section>
      <section>
        <h2><span className="num">5.</span>How do I export or delete my data?</h2>
        <p>Pro users can export all claims to CSV from Settings → Export Claims to CSV. To delete data, swipe a claim or open it and tap Delete Claim, or delete ClaimWatch to remove all locally stored data.</p>
      </section>
      <footer><span><a href="/apps/claimwatch/privacy">Privacy Policy</a></span><span><a href="/apps/claimwatch/terms">Terms of Use</a></span></footer>
    </main>
  );
}
