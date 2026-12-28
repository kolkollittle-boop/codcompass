import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support & FAQ — ProFiber: Protein & Fiber Log',
  description:
    'Support and frequently asked questions for ProFiber: offline USDA search, on-device Vision Nutrition Facts OCR, barcode lookup, and Restore Purchases.',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/profiber/support',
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
  .cc-legal a {
    color: #0066cc;
    text-decoration: underline;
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
    .cc-legal hr {
      border-top-color: #2c2c2e;
    }
  }
`;

export default function ProFiberSupportPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <h1>ProFiber Support &amp; FAQ</h1>
      <p className="cc-meta">
        App: ProFiber: Protein &amp; Fiber Log &middot; Direct Support:{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>

      <h2>How does offline USDA food search work?</h2>
      <p>
        ProFiber includes a built-in catalog of 218 common US foods with protein, dietary fiber,
        calories, carbs, and fat. Open the <strong>Log Food</strong> tab, stay on{' '}
        <strong>USDA</strong>, and search by food name or filter by <strong>High Protein</strong>,{' '}
        <strong>High Fiber</strong>, or <strong>Gentle / Low Fat</strong>. No internet connection
        or subscription is required.
      </p>

      <h2>How do I get the best results with Nutrition Facts OCR?</h2>
      <p>
        In <strong>Log Food &rarr; Scan</strong>, capture or select a well-lit, straight-on photo
        of the US FDA Nutrition Facts panel. ProFiber reads Calories, Total Fat, Total
        Carbohydrate, Dietary Fiber, and Protein completely on-device using Apple Vision, and lets
        you adjust portion multipliers (0.5x to 1.5x) before logging.
      </p>

      <h2>What if a barcode is not found in OpenFoodFacts?</h2>
      <p>
        Barcode lookup queries OpenFoodFacts using only the numeric UPC/EAN digits. If a newer or
        regional item is missing from OpenFoodFacts, tap{' '}
        <strong>Switch to Nutrition Label OCR</strong> to scan the package label directly on-device,
        or enter the macros in <strong>Log Food &rarr; Custom</strong>.
      </p>

      <h2>How do I restore my ProFiber Pro purchase on a new iPhone?</h2>
      <p>
        Make sure you are signed into the same Apple Account used for the original purchase. Open{' '}
        <strong>ProFiber</strong>, tap <strong>Pro</strong> in the top-right corner of the{' '}
        <strong>Today</strong> tab (or open <strong>Settings</strong>), and tap{' '}
        <strong>Restore Purchases</strong>. Your active Weekly, Annual, or Lifetime unlock will
        sync immediately via StoreKit 2.
      </p>

      <h2>How do I cancel a subscription or request a refund?</h2>
      <p>
        To manage or cancel a Weekly or Annual subscription, go to{' '}
        <strong>iPhone Settings &rarr; Apple Account &rarr; Subscriptions</strong>. For billing
        refunds, visit{' '}
        <a
          href="https://reportaproblem.apple.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          reportaproblem.apple.com
        </a>
        .
      </p>

      <hr />

      <h2>Still need help?</h2>
      <p>
        Email <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a> with your iPhone model,
        iOS version, and a brief description of the issue.
      </p>
      <p>
        Legal: <a href="/apps/profiber/privacy">Privacy Policy</a> &middot;{' '}
        <a href="/apps/profiber/terms">Terms of Use</a>
      </p>
    </main>
  );
}
