import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use — ProFiber: Protein & Fiber Log',
  description:
    'Terms of Use, non-medical wellness disclaimer, ProFiber Pro subscription terms, and Apple Standard EULA reference.',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/profiber/terms',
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

export default function ProFiberTermsPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <h1>ProFiber Terms of Use</h1>
      <p className="cc-meta">
        App: ProFiber: Protein &amp; Fiber Log &middot; Effective Date: December 28, 2026
      </p>

      <h2>1. Non-Medical Wellness Disclaimer</h2>
      <p>
        ProFiber is a general wellness, nutrition, and hydration logging tool.{' '}
        <strong>
          ProFiber does not calculate GLP-1 medication dosages, prescribe treatments, diagnose
          medical conditions, or provide medical advice.
        </strong>{' '}
        The optional Small-Appetite / GLP-1 Friendly Mode only adjusts nutritional display cues
        (such as protein density, high-fat pacing reminders, and hydration reminders). Always
        consult a qualified physician or registered dietitian regarding medications, clinical
        nutrition, or health conditions.
      </p>

      <h2>2. Nutrition Estimates</h2>
      <p>
        Offline USDA values, OpenFoodFacts barcode entries, and on-device Vision Nutrition Facts
        OCR outputs are provided for informational convenience. Always verify allergen and
        nutrition details directly against the physical product packaging.
      </p>

      <h2>3. ProFiber Pro Plans &amp; Billing</h2>
      <p>
        Core features—including the 218-item offline USDA catalog, manual logging, and barcode
        scanning—are free. Optional <strong>ProFiber Pro</strong> unlocks unlimited on-device
        Nutrition Facts OCR &amp; AI scans, extended trend history, and CSV export through Apple
        In-App Purchase:
      </p>
      <ul>
        <li>
          <strong>ProFiber Pro Weekly:</strong> $2.99 / week (auto-renewable subscription).
        </li>
        <li>
          <strong>ProFiber Pro Annual:</strong> $19.99 / year (auto-renewable subscription,
          includes a 7-day free introductory trial for eligible accounts).
        </li>
        <li>
          <strong>ProFiber Pro Lifetime:</strong> $39.99 one-time non-consumable unlock.
        </li>
      </ul>
      <p>
        Payment is charged to your Apple Account at confirmation of purchase (or at the end of the
        7-day free trial if not canceled beforehand). Auto-renewable subscriptions renew
        automatically unless canceled at least 24 hours before the end of the current billing
        period. You can manage or cancel subscriptions anytime in{' '}
        <strong>iPhone Settings &rarr; Apple Account &rarr; Subscriptions</strong>.
      </p>

      <h2>4. Refunds</h2>
      <p>
        All App Store purchases and subscriptions are billed and managed directly by Apple. To
        request a refund, visit{' '}
        <a
          href="https://reportaproblem.apple.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://reportaproblem.apple.com
        </a>
        .
      </p>

      <h2>5. Apple Standard EULA</h2>
      <p>
        Your use of ProFiber on Apple devices is governed by Apple&apos;s Standard Licensed
        Application End User License Agreement:{' '}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
        </a>
        .
      </p>

      <hr />

      <h2>6. Contact</h2>
      <p>
        Questions about these Terms of Use? Email{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>.
      </p>
      <p>
        Related: <a href="/apps/profiber/privacy">Privacy Policy</a> &middot;{' '}
        <a href="/apps/profiber/support">Support &amp; FAQ</a>
      </p>
    </main>
  );
}
