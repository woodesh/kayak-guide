import { useEffect } from "react";
import clsx from "clsx";
import Link from "next/link";

import type {} from "@/components/NotFound/interactive-ascii";

import { Typewriter } from "../Typewriter";

import { IconName, icons } from "./icons";

// High-contrast black icon badge
const IconBadge = ({ name }: { name: IconName }) => (
  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-slate-900/15 text-slate-900 dark:border-white/20 dark:text-white">
    {icons[name] || icons.shield}
  </span>
);

const card =
  "rounded-3xl border border-outline-subtle bg-background transition-colors";

const plain = "ink-button !no-underline";

const isExternal = (href: string) => href.startsWith("http");

const SmartLink = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) =>
  isExternal(href) ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(plain, className)}
    >
      {children}
    </a>
  ) : (
    <Link href={href} className={clsx(plain, className)}>
      {children}
    </Link>
  );

/* ------------------------------------------------------------------ */
/* 1. Get started cards (2 wide + 3 medium)                            */
/* ------------------------------------------------------------------ */

const starterGuides: {
  title: string;
  description: string;
  href: string;
  icon: IconName;
}[] = [
  {
    title: "简介：认识 Kayak",
    description: "1 分钟了解它能帮您处理哪些办案工作，以及和普通 AI 聊天的区别",
    href: "/guide/overview",
    icon: "layers",
  },
  {
    title: "下载、安装与初始化",
    description: "macOS / Windows 安装、安全软件放行与初次沙盒初始化",
    href: "/guide/install",
    icon: "server",
  },
  {
    title: "界面与新建任务",
    description: "看懂主界面、调节思考强度，一句话跑通第一个任务",
    href: "/guide/quickstart",
    icon: "rocket",
  },
  {
    title: "看结果与保存文件",
    description: "用原生附件卡片保存成品，点击法条引用核对原文",
    href: "/guide/results",
    icon: "fileText",
  },
  {
    title: "数据安全与隐私保护",
    description: "本地优先、数据自主、隐私可控与国家网信办合规备案",
    href: "/support/data-security",
    icon: "shield",
  },
];

export const GetStarted = () => (
  <div className="mt-6 grid gap-3 sm:grid-cols-6">
    {starterGuides.map(({ title, description, href, icon }, index) => (
      <SmartLink
        key={href}
        href={href}
        className={clsx(
          card,
          "block p-6 hover:bg-container/60",
          index < 2 ? "sm:col-span-3" : "sm:col-span-2"
        )}
      >
        <IconBadge name={icon} />
        <span className="mt-5 block text-base font-semibold leading-6 !text-primary">
          {title}
        </span>
        <span className="mt-1 block text-sm font-medium leading-5 !text-secondary">
          {description}
        </span>
      </SmartLink>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* 2. Core Legal Workflows (3 columns with hairline dividers & pills)  */
/* ------------------------------------------------------------------ */

const useCases: {
  title: string;
  description: string;
  links: { label: string; href: string; badge?: string }[];
}[] = [
  {
    title: "法律意见书与封面设计",
    description: "法律意见书、本所专属封面封底与规范文书交付",
    links: [
      {
        label: "法律意见书",
        href: "/legal/legal-opinion",
      },
      {
        label: "意见书封面与品牌定制",
        href: "/legal/opinion-branding",
      },
      {
        label: "写文书、调查令与法院稿",
        href: "/legal/legal-documents",
      },
      {
        label: "微信连接远程办案",
        href: "/connect/wechat",
      },
    ],
  },
  {
    title: "理案卷与查依据",
    description: "整理卷宗、回单去重、查法规与看类案",
    links: [
      {
        label: "整理案卷与对流水",
        href: "/legal/files-and-evidence",
      },
      {
        label: "查法规与看类案",
        href: "/legal/law-and-cases",
      },
      {
        label: "终本恢复与执行推进",
        href: "/legal/enforcement-plan",
      },
    ],
  },
  {
    title: "查线索与算案款",
    description: "穿透企业线索、精算利息与案款分配",
    links: [
      {
        label: "财产线索插件",
        badge: "限时免费",
        href: "/legal/company-check",
      },
      {
        label: "算利息与案款分配",
        href: "/legal/interest-and-money",
      },
      {
        label: "按角色场景速查",
        href: "/scenarios/quick-prompts",
      },
    ],
  },
];

export const BuildOnInk = () => (
  <div className="mt-6 grid border-t border-outline-subtle lg:grid-cols-3">
    {useCases.map(({ title, description, links }) => (
      <div
        key={title}
        className="border-outline-subtle py-8 max-lg:border-b lg:px-8 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
      >
        <div className="text-xl font-semibold leading-7 tracking-[-0.02em] !text-primary">
          {title}
        </div>
        <div className="mt-1 text-sm font-medium leading-5 !text-secondary">
          {description}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {links.map(({ label, href, badge }) => (
            <SmartLink
              key={href}
              href={href}
              className="inline-flex items-center gap-1.5 rounded-full bg-container px-3.5 py-1.5 text-[13px] font-semibold !text-primary transition-colors hover:bg-container-2"
            >
              <span>{label}</span>
              {badge ? (
                <span className="inline-flex items-center rounded-[5px] bg-emerald-500/12 px-1.5 py-[2px] text-[11px] font-semibold leading-[14px] text-emerald-700 dark:text-emerald-300">
                  {badge}
                </span>
              ) : null}
            </SmartLink>
          ))}
        </div>
      </div>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* 3. Featured Capabilities (6 horizontal cards)                      */
/* ------------------------------------------------------------------ */

const tools: {
  title: string;
  badge?: string;
  description: string;
  href: string;
  icon: IconName;
}[] = [
  {
    title: "法律意见书",
    description: "签约前发咨询版（自动附报价），付费后发专业版深度交付",
    href: "/legal/legal-opinion",
    icon: "fileText",
  },
  {
    title: "意见书封面与品牌定制",
    description: "零门槛定制本所封面封底、律师简介、内页色板与报价",
    href: "/legal/opinion-branding",
    icon: "layers",
  },
  {
    title: "财产线索插件",
    badge: "限时免费",
    description: "机构开通免配密钥，30 余项企业与执行线索查询",
    href: "/legal/company-check",
    icon: "database",
  },
  {
    title: "微信连接远程办案",
    description: "扫码绑定案件，手机发材料、文书自动回传微信",
    href: "/connect/wechat",
    icon: "zap",
  },
  {
    title: "迟延利息与案款精算",
    description: "按法释〔2014〕8号分段核算，导出带公式 Excel",
    href: "/legal/interest-and-money",
    icon: "calculator",
  },
  {
    title: "机构钱包与开票报销",
    description: "机构额度与个人余额双轨扣费，在线充值与开票指引",
    href: "/account/wallet-and-topup",
    icon: "shield",
  },
];

export const Tools = () => (
  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {tools.map(({ title, badge, description, href, icon }) => (
      <SmartLink
        key={href}
        href={href}
        className={clsx(
          card,
          "flex items-center gap-4 px-5 py-[18px] hover:bg-container/60"
        )}
      >
        <IconBadge name={icon} />
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold leading-5 !text-primary">
            <span>{title}</span>
            {badge ? (
              <span className="inline-flex items-center rounded-[5px] bg-emerald-500/12 px-1.5 py-[2px] text-[11px] font-semibold leading-[14px] text-emerald-700 dark:text-emerald-300">
                {badge}
              </span>
            ) : null}
          </span>
          <span className="mt-1 block text-[13px] font-medium leading-5 !text-secondary">
            {description}
          </span>
        </span>
      </SmartLink>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* 4. Banner Section                                                  */
/* ------------------------------------------------------------------ */

export const LegalAgentBanner = () => {
  useEffect(() => {
    import("@/components/NotFound/interactive-ascii");
  }, []);

  return (
    <div
      className={clsx(
        card,
        "legal-agent-banner relative mt-12 overflow-hidden px-8 py-9"
      )}
    >
      <div className="legal-agent-banner__layout">
        <div className="relative min-w-0 max-w-xl">
          <div className="text-2xl font-semibold !text-primary sm:text-3xl">
            <Typewriter text="本地优先，数据自主，隐私可控" />
          </div>
          <div className="mt-3 text-sm font-medium leading-relaxed !text-primary/70">
            原始案卷与历史对话均留在您自己的电脑，平台不建立用户对话档案；底层模型已完成国家网信办备案，面向高敏感机构支持私有化部署。
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <SmartLink
              href="/support/data-security"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold !text-background transition-opacity hover:opacity-85"
            >
              查看数据安全保障
            </SmartLink>
            <SmartLink
              href="/support/ai-compliance"
              className="inline-flex items-center rounded-full bg-container px-5 py-2.5 text-sm font-semibold !text-primary transition-colors hover:bg-container-2"
            >
              最高法 AI 使用规范
            </SmartLink>
          </div>
        </div>
        {/* Keep decorative glyphs outside the text column at every animation frame. */}
        <div className="legal-agent-banner__art" aria-hidden="true">
          <interactive-ascii
            style={{ position: "absolute", inset: 0 }}
            value="3"
            speed="0.9"
            interaction="0.9"
            phase="12"
          />
        </div>
      </div>
    </div>
  );
};

export const BuilderProgram = LegalAgentBanner;

/* ------------------------------------------------------------------ */
/* 5. Resources Pills                                                 */
/* ------------------------------------------------------------------ */

const resources: { label: string; href: string; icon: IconName }[] = [
  { label: "入门指南", href: "/guide/overview", icon: "rocket" },
  { label: "按角色场景速查", href: "/scenarios/quick-prompts", icon: "code" },
  {
    label: "高频完整案例演练",
    href: "/scenarios/case-walkthroughs",
    icon: "fileText",
  },
  {
    label: "账号激活与费用",
    href: "/account/wallet-and-topup",
    icon: "layers",
  },
  { label: "常见问题与排障", href: "/support/faq", icon: "help" },
  { label: "帮助与问题反馈", href: "/support/feedback", icon: "shield" },
];

export const Resources = () => (
  <div className="mt-6 flex flex-wrap gap-2">
    {resources.map(({ label, href, icon }) => (
      <SmartLink
        key={label}
        href={href}
        className="inline-flex items-center gap-2 rounded-full bg-container py-2.5 pl-2.5 pr-4 text-sm font-semibold leading-5 !text-primary transition-colors hover:bg-container-2"
      >
        {icons[icon] || icons.shield}
        {label}
      </SmartLink>
    ))}
  </div>
);
