import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '技术支持与常见问题 Support & FAQ — 智能记账本 (SmartExpenseTracker)',
  description:
    '智能记账本 (SmartExpenseTracker) 技术支持与常见问题：纯本地记账、无需注册登录、数据存储与换机备份说明。',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/smartexpensetracker/support',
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

export default function SmartExpenseTrackerSupportPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <h1>智能记账本 技术支持与常见问题 / SmartExpenseTracker Support &amp; FAQ</h1>
      <p className="cc-meta">
        应用 / App: 智能记账本 (SmartExpenseTracker) &middot; 最后更新 / Last Updated: 2026 年 12 月 30 日
        (December 30, 2026) &middot; 联系邮箱 / Contact:{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>

      <h2>1. 需要注册账号或登录吗？ / Do I need an account or sign-in?</h2>
      <p>
        不需要。智能记账本是一款纯本地记账应用，无需注册或登录账号，安装后即可直接使用全部核心功能。1.0
        版本完全免费，无内购、无订阅、无广告。
      </p>
      <p>
        No. SmartExpenseTracker is a local-only expense tracker. No registration or sign-in is
        required, and all core features are immediately available upon launch. Version 1.0 is
        completely free with no in-app purchases, no subscriptions, and no ads.
      </p>

      <h2>2. 我的记账数据存储在哪里？ / Where is my data stored?</h2>
      <p>
        您的所有收支记录、分类、预算与偏好设置均仅保存在您设备本地存储中。我们不收集、不上传、不共享也不出售您的任何数据，应用内不含第三方分析或追踪
        SDK。
      </p>
      <p>
        All of your transactions, categories, budgets, and preferences are stored strictly locally
        on your device. We do not collect, upload, share, or sell any of your data, and the app
        contains no third-party analytics or tracking SDKs.
      </p>

      <h2>3. 换手机后数据还在吗？ / Will my data remain if I switch phones?</h2>
      <p>
        本应用不提供账号云同步服务。当您更换 iPhone 或 iPad 时，本地数据会随 Apple
        系统整机备份（如 iCloud 云备份或电脑加密备份）一并迁移至新设备。此外，您也可以随时在应用内「我的
        &rarr; 数据备份与导出」中将数据导出为 CSV 或 JSON 文件自行保存。
      </p>
      <p>
        The app does not provide account-based cloud sync. When upgrading or switching to a new
        iPhone or iPad, your local app data migrates via your Apple system backup (such as iCloud
        Backup or an encrypted local backup). You can also export your records anytime as CSV or
        JSON files from <strong>Profile &rarr; Data Backup &amp; Export</strong>.
      </p>

      <h2>4. 智能分类和小票识别会把数据发到云端 AI 吗？ / Does smart categorization or OCR send data to cloud AI?</h2>
      <p>
        不会。智能分类仅在设备本地基于您自己的交易记录运行，不会发送到任何云端 AI
        服务；拍照小票识别基于设备端 Apple Vision 文字识别能力在本地完成，照片不会离开您的设备；语音记账使用
        Apple 系统语音识别能力。
      </p>
      <p>
        No. Smart categorization runs entirely on-device based on your own local transaction
        records and is never sent to any cloud AI service. Receipt scanning runs locally on-device
        using Apple Vision OCR, so your photos never leave your device, and voice entry uses
        Apple&apos;s system speech recognition.
      </p>

      <hr />

      <h2>5. 联系我们 / Contact Us</h2>
      <p>
        如果您在使用过程中遇到任何问题或有改进建议，请发送邮件至{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>，我们会在 2 个工作日内回复。
      </p>
      <p>
        For support requests or feedback, please email{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>.
      </p>
      <p>
        相关页面 / Related:{' '}
        <a href="/apps/smartexpensetracker/privacy">隐私政策 Privacy Policy</a> &middot;{' '}
        <a href="/apps/smartexpensetracker/terms">用户协议 Terms of Use</a>
      </p>
      <p className="cc-meta">&copy; 2026 Yongfeng Xu</p>
    </main>
  );
}
