import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '隐私政策 Privacy Policy — 智能记账本 (SmartExpenseTracker)',
  description:
    '智能记账本 (SmartExpenseTracker) 隐私政策：纯本地记账应用，无需登录，不收集、不上传、不出售用户数据。',
  alternates: {
    canonical: 'https://www.codcompass.com/apps/smartexpensetracker/privacy',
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

export default function SmartExpenseTrackerPrivacyPage() {
  return (
    <main className="cc-legal">
      <style dangerouslySetInnerHTML={{ __html: legalStyles }} />

      <h1>智能记账本 隐私政策 / SmartExpenseTracker Privacy Policy</h1>
      <p className="cc-meta">
        应用 / App: 智能记账本 (SmartExpenseTracker) &middot; 最后更新 / Last Updated: 2026 年 12 月 30 日
        (December 30, 2026) &middot; 联系邮箱 / Contact:{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>

      <h2>1. 核心原则：纯本地记账，无需登录 / Local-Only, No Account Required</h2>
      <p>
        智能记账本（SmartExpenseTracker）是一款纯本地个人记账应用。您无需注册或登录账号即可使用全部功能。您的收支记录、分类、预算设置及应用偏好均<strong>仅保存在您的设备本地</strong>。
      </p>
      <p>
        SmartExpenseTracker is a local-only personal expense tracking app. No account or sign-in
        is required. All of your transactions, categories, budgets, and settings are stored{' '}
        <strong>exclusively on your device</strong>.
      </p>

      <h2>2. 不收集、不上传、不出售数据 / Zero Data Collection</h2>
      <ul>
        <li>
          <strong>不收集个人或财务数据 / No Collection：</strong>我们不会收集、上传、共享或出售您的任何记账数据、身份信息或设备标识符。
        </li>
        <li>
          <strong>无广告与第三方追踪 / No Ads or Tracking SDKs：</strong>本应用 1.0
          版本无任何广告，未集成任何第三方统计分析、崩溃上报或广告追踪 SDK。
        </li>
      </ul>

      <h2>3. 设备端智能分类与识别权限 / On-Device Processing &amp; Permissions</h2>
      <ul>
        <li>
          <strong>本地智能分类 / On-Device Smart Categorization：</strong>智能分类功能完全在您的设备本地基于您自己的交易记录运行，不会将任何记录发送到云端
          AI 或外部服务器。
        </li>
        <li>
          <strong>相机与相册（小票识别）/ Camera &amp; Photos (Receipt OCR)：</strong>仅在您主动选择拍照或从相册选取小票时使用，通过设备端
          Apple Vision 框架在本地识别金额、商户与日期，图片绝不上传。
        </li>
        <li>
          <strong>麦克风与语音识别（语音记账）/ Microphone &amp; Speech Recognition：</strong>仅在您点击语音记账时通过
          Apple 系统语音识别将语音实时转换为记账文本。
        </li>
      </ul>

      <h2>4. 数据删除与系统备份 / Data Deletion &amp; System Backups</h2>
      <p>
        您可以通过应用内的删除功能移除单条记录或清除全部本地数据。卸载/删除本应用后，设备本地沙盒中的所有数据将被系统立即清除；如您的设备开启了
        iCloud 或本地整机备份，系统备份中的历史副本将按照 Apple 系统设置保留或清除。
      </p>
      <p>
        Deleting the app removes all local app data stored on your device. Any system backup copies
        (such as iCloud Backup) are governed by your Apple device backup settings.
      </p>

      <h2>5. 儿童隐私 / Children&apos;s Privacy</h2>
      <p>
        本应用不收集任何个人数据，也不会主动向儿童收集任何个人信息。
      </p>
      <p>
        Because we do not collect personal data from any user, we do not knowingly collect personal
        information from children.
      </p>

      <hr />

      <h2>6. 联系方式 / Contact</h2>
      <p>
        如对本隐私政策有任何疑问，请联系：{' '}
        <a href="mailto:kollittle@21cn.com">kollittle@21cn.com</a>
      </p>
      <p>
        相关页面 / Related:{' '}
        <a href="/apps/smartexpensetracker/support">技术支持 Support &amp; FAQ</a> &middot;{' '}
        <a href="/apps/smartexpensetracker/terms">用户协议 Terms of Use</a>
      </p>
      <p className="cc-meta">&copy; 2026 Yongfeng Xu</p>
    </main>
  );
}
