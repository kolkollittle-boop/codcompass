import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — CodCompass',
  description: 'CodCompass Privacy Policy: what stays on your iPhone, what Apple and Google process, and the choices you have.',
  alternates: { canonical: 'https://codcompass.com/apps/subscriptions/privacy' },
};

const css = '\n.cc-legal{max-width:720px;margin:0 auto;padding:48px 22px 64px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.5;letter-spacing:-.01em}\n.cc-legal header{padding-bottom:28px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:28px}\n.cc-legal .brand{display:inline-flex;align-items:center;gap:8px;color:#6e6e73;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;text-decoration:none;margin-bottom:14px}\n.cc-legal .mark{width:22px;height:22px;border-radius:6px;background:linear-gradient(145deg,#0a84ff,#0055c4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700}\n.cc-legal h1{font-size:40px;line-height:1.1;letter-spacing:-.03em;margin:0 0 8px}\n.cc-legal .updated{color:#6e6e73;font-size:15px;margin:0 0 18px}\n.cc-legal .intro{font-size:19px;line-height:1.47;margin:0}\n.cc-legal section{margin:0 0 30px}\n.cc-legal h2{font-size:21px;line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}\n.cc-legal h2 .num{display:inline-block;min-width:1.6em;color:#6e6e73;font-weight:600}\n.cc-legal h3{font-size:18px;margin:0 0 8px}\n.cc-legal p{margin:0 0 12px}\n.cc-legal ul{margin:0 0 12px;padding-left:22px}\n.cc-legal li{margin:0 0 8px}\n.cc-legal a{color:#0071e3;text-decoration:none}\n.cc-legal a:hover{text-decoration:underline}\n.cc-legal footer{margin-top:44px;padding-top:22px;border-top:1px solid rgba(0,0,0,.08);color:#6e6e73;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}\n.cc-legal footer a{color:#6e6e73}\n@media (prefers-color-scheme:dark){.cc-legal{color:#f5f5f7}.cc-legal header,.cc-legal footer{border-color:rgba(255,255,255,.12)}.cc-legal a{color:#2997ff}.cc-legal .brand,.cc-legal .updated,.cc-legal h2 .num,.cc-legal footer,.cc-legal footer a{color:#a1a1a6}}\n@media (max-width:480px){.cc-legal{padding:32px 18px 48px}.cc-legal h1{font-size:32px}.cc-legal .intro{font-size:18px}}\n';

export default function Page() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <a className="brand" href="https://codcompass.com"><span className="mark">C</span>CodCompass</a>
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated: December 24, 2026</p>
    <p>CodCompass is a subscription tracker for iPhone. It is built so you do not need an account, do not connect a bank, and never upload your bills. This policy explains exactly what stays on your device, what is processed by Apple or Google, and what choices you have.</p>
      </header>
      <section>
        <h2><span className="num">1.</span>The short version</h2>
        <p>CodCompass does not operate an account system or a server that stores your subscriptions. Your list, notes, import results, cancellation progress and settings live on your iPhone.</p>
        <p>We do not sell personal data. We do not ask for your name, email address, phone number, contacts, precise location or bank credentials.</p>
      </section>
      <section>
        <h2><span className="num">2.</span>Information stored on your device</h2>
        <p>The following information is created and kept locally by the app:</p>
        <ul><li>Subscriptions you add or import: service name, price, billing cycle, category, dates, status and notes.</li><li>Cancellation progress: the step you are on, whether a request was sent, and any failure note you enter.</li><li>Import results: text recognised from screenshots, PDFs, CSV files or pasted text is processed on the device and only the subscriptions you confirm are saved.</li><li>Settings: reminder preferences, calendar switch, widget snapshot and free-plan usage counters.</li><li>Purchase state: whether Pro, Remove Ads or email credits are active, as reported by the App Store on this device.</li></ul>
      </section>
      <section>
        <h2><span className="num">3.</span>Imports and on-device processing</h2>
        <p>Screenshots, PDF statements, CSV exports and pasted text are read entirely on your iPhone using Apple's on-device frameworks (Vision for text recognition, PDFKit for PDFs, PhotosUI for picking images). Nothing from an import is sent to us or to any third-party server.</p>
        <p>You choose which images or files to share with the app. CodCompass only reads the items you select.</p>
      </section>
      <section>
        <h2><span className="num">4.</span>Notifications</h2>
        <p>Renewal and free-trial reminders are local notifications scheduled by iOS on your device. They are not push notifications, and no reminder content leaves your phone. You can change reminder settings in the app or turn notifications off in iOS Settings.</p>
      </section>
      <section>
        <h2><span className="num">5.</span>Calendar</h2>
        <p>If you turn on calendar sync (a Pro feature), CodCompass creates a calendar named “CodCompass renewals” and adds your upcoming renewal dates to it. The app only adds, updates and removes events in that calendar. You can turn this off in the app at any time, which removes the events it created; you can also revoke calendar access in iOS Settings.</p>
      </section>
      <section>
        <h2><span className="num">6.</span>Purchases</h2>
        <p>Subscriptions (weekly, monthly, yearly), Lifetime, Remove Ads and cancellation email credits are sold through Apple's In-App Purchase system. Apple processes the payment and provides us with anonymous sales reports; we never receive your card details or Apple ID. CodCompass reads your purchase status from StoreKit on the device to unlock features and to restore purchases.</p>
        <p>Apple's handling of purchase data is described in Apple's Privacy Policy at <a href="https://www.apple.com/privacy/">apple.com/privacy</a>.</p>
      </section>
      <section>
        <h2><span className="num">7.</span>Advertising</h2>
        <p>The free plan shows two ad placements served by the Google Mobile Ads SDK: a banner at the bottom of the Subscriptions list, and a single interstitial after an import. Ads are requested as non-personalized (the request sets Google's npa parameter), and CodCompass does not request App Tracking Transparency permission and does not use the advertising identifier to deliver personalized or cross-app advertising.</p>
        <p>To deliver ads, measure their performance, prevent fraud and improve its SDK, Google may receive technical information such as your IP address, device model, operating system version, language, coarse (city-level) location derived from your IP address, device identifiers (such as the advertising identifier or an app-scoped device ID), how you interact with the app and its ads, and crash or performance diagnostics. Google processes this information under its own privacy policy (<a href="https://policies.google.com/privacy">policies.google.com/privacy</a>).</p>
        <p>If you are in the European Economic Area, the United Kingdom or Switzerland, CodCompass uses Google's User Messaging Platform to ask for your consent before any ad is requested. The form lets you consent, decline, or manage purposes and partners, and you can change or withdraw your choice at any time in Settings → Privacy options. If you decline, no ads are requested and the advertising SDK is not started.</p>
        <p>Pro subscribers and users who bought Remove Ads never see ads, and the app does not request them for those users.</p>
      </section>
      <section>
        <h2><span className="num">8.</span>Analytics</h2>
        <p>CodCompass does not include third-party analytics or crash-reporting SDKs. If you have opted in to share analytics with Apple in iOS Settings, Apple may provide us with aggregated App Store analytics (for example, crashes and download counts) that cannot identify you.</p>
      </section>
      <section>
        <h2><span className="num">9.</span>What we do not collect</h2>
        <p>We do not collect your name, email address, contacts, photos library contents, precise location, health data, or bank and card credentials. We do not upload your subscription list or statement contents.</p>
      </section>
      <section>
        <h2><span className="num">10.</span>Your choices and data deletion</h2>
        <p>You can delete individual subscriptions, or delete everything at once with Settings → Delete all subscriptions. Deleting the app removes its local data from your device. Widget data is stored in the app's shared container and is removed with the app. Purchase records are held by Apple and can be restored with Restore Purchases.</p>
        <p>You can revoke notification and calendar permissions at any time in iOS Settings → CodCompass.</p>
      </section>
      <section>
        <h2><span className="num">11.</span>Children</h2>
        <p>CodCompass is not directed to children under 13 and we do not knowingly collect information from children.</p>
      </section>
      <section>
        <h2><span className="num">12.</span>Changes and contact</h2>
        <p>If this policy changes, we will update the date at the top of this page and, for material changes, show a notice in the app before the change takes effect.</p>
        <p>Questions about privacy? Email <a href="mailto:support@codcompass.com">support@codcompass.com</a>.</p>
      </section>
      <footer><span><a href="/apps/subscriptions/terms">Terms of Use</a></span></footer>
    </main>
  );
}
