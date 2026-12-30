import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '用户协议 Terms of Use — 智能记账本 (SmartExpenseTracker)',
  description:
    '智能记账本 (SmartExpenseTracker) 用户协议：按现状提供、个人记账用途、不构成财务建议、用户自行负责数据备份。',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/smartexpensetracker/terms',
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

export default function SmartExpenseTrackerTermsPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <h1>智能记账本 用户协议 / SmartExpenseTracker Terms of Use</h1>
      <p className="cc-meta">
        应用 / App: 智能记账本 (SmartExpenseTracker) &middot; 最后更新 / Last Updated: 2026 年 12 月 30 日
        (December 30, 2026) &middot; 联系邮箱 / Contact:{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>

      <h2>1. 个人记账用途与非专业建议声明 / Personal Use &amp; No Financial Advice</h2>
      <p>
        智能记账本（SmartExpenseTracker）仅供个人日常收支记录、预算管理与消费统计之用。应用内的统计报表、分类建议及本地小票/语音识别结果仅供参考，
        <strong>不构成任何财务、会计、税务或投资建议</strong>。请以您的实际消费凭证与金融机构账单为准。
      </p>
      <p>
        SmartExpenseTracker is provided solely for personal expense tracking and budgeting. Charts,
        reports, smart category suggestions, and on-device OCR/voice recognition outputs are for
        informational convenience only and{' '}
        <strong>do not constitute financial, accounting, tax, or investment advice</strong>.
      </p>

      <h2>2. 按现状提供与免责声明 / Provided &ldquo;As Is&rdquo; &amp; Limitation of Liability</h2>
      <p>
        本应用按「现状」（AS IS）及「现有可用」基础提供，1.0 版本免费使用，不含任何内购或云同步服务。在适用法律允许的最大范围内，开发者不对本应用的适销性、特定用途适用性或不间断无错误运行作任何明示或默示担保，亦不对任何数据丢失或间接、附带、特殊或衍生性损害承担责任。
      </p>
      <p>
        The app is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without
        warranties of any kind. To the maximum extent permitted by applicable law, the developer
        shall not be liable for any data loss or any indirect, incidental, special, or consequential
        damages arising out of your use of the app.
      </p>

      <h2>3. 数据备份责任 / User Responsibility for Backups</h2>
      <p>
        本应用所有数据均保存在您的设备本地，无账号云端同步。请您妥善保管设备并定期通过应用内「数据备份与导出」（CSV / JSON）或
        iOS 系统备份留存重要数据，数据备份由用户自行负责。
      </p>
      <p>
        Because all data is stored locally on your device without account-based cloud sync, you are
        solely responsible for backing up your data using the in-app CSV/JSON export feature or
        your iOS device backups.
      </p>

      <h2>4. Apple 标准最终用户许可协议 / Apple Standard EULA</h2>
      <p>
        您在 Apple 设备上使用本应用同时受 Apple 标准最终用户许可协议（Standard EULA）约束：{' '}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
        </a>
        。
      </p>

      <hr />

      <h2>5. 联系我们 / Contact</h2>
      <p>
        如对本用户协议有任何疑问，请联系：{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>
      <p>
        相关页面 / Related:{' '}
        <a href="/apps/smartexpensetracker/privacy">隐私政策 Privacy Policy</a> &middot;{' '}
        <a href="/apps/smartexpensetracker/support">技术支持 Support &amp; FAQ</a>
      </p>
      <p className="cc-meta">&copy; 2026 Yongfeng Xu</p>
    </main>
  );
}
