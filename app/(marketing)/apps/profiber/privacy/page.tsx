import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — ProFiber: Protein & Fiber Log',
  description:
    'Privacy Policy for ProFiber: Protein & Fiber Log. On-device USDA food search, on-device Vision Nutrition Facts OCR, and Data Not Collected.',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/profiber/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const legalStyles = `
  .cc-legal {
    max-width: 720px;
    margin: 0 auto;
    padding: 40px 20px 64px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.65;
    color: #1c1c1e;
    background: #ffffff;
  }
  .cc-legal h1 {
    font-size: 28px;
    line-height: 1.25;
    margin: 0 0 8px;
    letter-spacing: -0.02em;
  }
  .cc-legal .cc-meta {
    font-size: 14px;
    color: #636366;
    margin: 0 0 28px;
  }
  .cc-legal h2 {
    font-size: 18px;
    margin: 28px 0 10px;
    letter-spacing: -0.01em;
  }
  .cc-legal p, .cc-legal li {
    font-size: 15px;
    margin: 0 0 12px;
  }
  .cc-legal ul {
    padding-left: 20px;
    margin: 0 0 14px;
  }
  .cc-legal a {
    color: #0066cc;
    text-decoration: underline;
  }
  .cc-legal .cc-badge {
    display: inline-block;
    font-size: 13px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 999px;
    background: #eef6f0;
    color: #1b5e20;
    margin-bottom: 16px;
  }
  .cc-legal hr {
    border: 0;
    border-top: 1px solid #e5e5ea;
    margin: 28px 0;
  }
  @media (prefers-color-scheme: dark) {
    .cc-legal {
      color: #f2f2f7;
      background: #0b0b0c;
    }
    .cc-legal .cc-meta {
      color: #aeaeb2;
    }
    .cc-legal a {
      color: #64d2ff;
    }
    .cc-legal .cc-badge {
      background: #14301c;
      color: #81c784;
    }
    .cc-legal hr {
      border-top-color: #2c2c2e;
    }
  }
`;

export default function ProFiberPrivacyPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <div className="cc-badge">App Store Privacy: Data Not Collected</div>
      <h1>ProFiber Privacy Policy</h1>
      <p className="cc-meta">
        App: ProFiber: Protein &amp; Fiber Log &middot; Effective Date: December 28, 2026
      </p>

      <p>
        ProFiber is built with an on-device-first architecture so you can track daily protein,
        dietary fiber, and hydration without creating an account or handing over your personal
        health log.
      </p>

      <h2>1. Data Not Collected &amp; Local On-Device Storage</h2>
      <p>
        ProFiber does not require sign-in, does not operate user-tracking servers, and falls under
        Apple&apos;s <strong>Data Not Collected</strong> privacy designation for its core
        experience. Your daily meal logs, water intake, Small-Appetite / GLP-1 display preferences,
        and daily goals are stored locally on your iPhone.
      </p>

      <h2>2. 100% On-Device USDA Search &amp; Vision Nutrition Facts OCR</h2>
      <ul>
        <li>
          <strong>Offline 218-Item USDA Catalog:</strong> Searching foods, filtering by High
          Protein, High Fiber, or Gentle / Low Fat, and logging portions happen entirely on-device
          with zero network requests.
        </li>
        <li>
          <strong>On-Device Vision Nutrition Facts OCR:</strong> Scanning packaged Nutrition Facts
          labels uses Apple&apos;s native on-device Vision framework. Label images are processed
          locally on your device and are never uploaded to our servers.
        </li>
      </ul>

      <h2>3. Numeric-Only OpenFoodFacts Barcode Lookup</h2>
      <p>
        When you scan or enter a product barcode, ProFiber sends only the numeric UPC/EAN barcode
        digits to the public OpenFoodFacts database to retrieve publicly available product
        nutrition facts. No user identifier, account email, or meal history is attached to that
        lookup.
      </p>

      <h2>4. Optional Cloud Meal AI (Explicit Opt-In Only)</h2>
      <p>
        If optional Cloud Meal AI photo estimation is configured, ProFiber will never upload a meal
        photo automatically. Before any image leaves your device, the app presents a clear in-app
        consent prompt requiring your explicit opt-in permission. You can decline and continue
        using on-device Nutrition Facts OCR, USDA search, barcode lookup, and manual logging at any
        time.
      </p>

      <h2>5. Zero Ad SDKs &amp; No Third-Party Tracking</h2>
      <p>
        ProFiber contains zero third-party advertising SDKs, does not sell or rent personal data,
        and does not track you across third-party apps or websites. In-App Purchases and
        subscriptions are processed directly by Apple via StoreKit 2.
      </p>

      <h2>6. Managing or Deleting Your Data</h2>
      <p>
        Because your nutrition logs live locally on your device, you can delete individual entries
        inside the app or erase all locally stored data by uninstalling ProFiber from your iPhone.
      </p>

      <hr />

      <h2>7. Contact</h2>
      <p>
        Questions about this Privacy Policy? Email us at{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>.
      </p>
      <p>
        Related: <a href="/apps/profiber/terms">Terms of Use</a> &middot;{' '}
        <a href="/apps/profiber/support">Support &amp; FAQ</a>
      </p>
    </main>
  );
}
