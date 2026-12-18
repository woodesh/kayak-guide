import Link from "next/link";

import { KayakLogo } from "@/icons/KayakLogo";

const navColumns = [
  {
    title: "入门与办案",
    links: [
      { label: "简介：认识 Kayak", href: "/guide/overview" },
      { label: "下载、安装与初始化", href: "/guide/install" },
      { label: "法律意见书", href: "/legal/legal-opinion" },
      { label: "意见书封面与品牌定制", href: "/legal/opinion-branding" },
      { label: "查企业与财产线索（限时免费）", href: "/legal/company-check" },
      { label: "微信连接远程办案", href: "/connect/wechat" },
    ],
  },
  {
    title: "账号、安全与合规",
    links: [
      { label: "机构钱包与自主充值", href: "/account/wallet-and-topup" },
      { label: "用量查看、发票与报销", href: "/account/usage-and-invoice" },
      { label: "数据安全与隐私保护", href: "/support/data-security" },
      { label: "常见问题与排障", href: "/support/faq" },
      { label: "最高法人工智能使用规范", href: "/support/ai-compliance" },
      {
        label: "知识产权与软件使用声明",
        href: "/support/intellectual-property",
      },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="relative mt-24 border-t border-outline-subtle bg-background pt-16 pb-12 md:mt-32">
      <div className="mx-auto max-w-[var(--layout-width)] px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <KayakLogo />
            <p className="max-w-sm text-sm leading-relaxed text-secondary">
              面向法律工作者的 Kayak
              使用说明书——本地优先，数据自主，隐私可控，陪您高效完成案卷整理、检索计算与规范文书交付。
            </p>
          </div>

          {/* Nav columns */}
          {navColumns.map((col) => (
            <div key={col.title} className="space-y-3">
              <h4 className="text-sm font-semibold text-primary tracking-wide">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs">
                {col.links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-secondary transition-colors hover:text-primary !no-underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-outline-subtle pt-6 text-xs text-secondary sm:flex-row">
          <span>© {new Date().getFullYear()} Kayak 开发者及相关权利人</span>
          <span className="text-secondary/70">
            本地优先 · 数据自主 · 隐私可控
          </span>
        </div>
      </div>
    </footer>
  );
};
