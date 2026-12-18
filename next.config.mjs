import nextra from "nextra";
import path from "path";
import remarkCodeImport from "remark-code-import";
import { fileURLToPath } from "url";

import {
  inkShikiLightTheme,
  inkShikiTheme,
} from "./src/utils/shiki-ink-theme.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const withNextra = nextra({
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.tsx",
  defaultShowCopyCode: true,
  mdxOptions: {
    remarkPlugins: [remarkCodeImport],
    rehypePrettyCodeOptions: {
      theme: { light: inkShikiLightTheme, dark: inkShikiTheme },
    },
  },
});

const config = withNextra({
  async redirects() {
    return [
      { source: "/build/verify", destination: "/", permanent: false },
      // Legacy Start routes
      { source: "/start", destination: "/guide/overview", permanent: false },
      { source: "/start/01-what-is-kayak", destination: "/guide/overview", permanent: false },
      { source: "/start/02-installation-setup", destination: "/guide/install", permanent: false },
      { source: "/start/03-model-account", destination: "/account/wallet-and-topup", permanent: false },
      { source: "/start/04-plugin-activation", destination: "/legal/company-check", permanent: false },
      { source: "/start/basics/00-desktop-quickstart", destination: "/guide/quickstart", permanent: false },
      { source: "/start/basics/05-first-legal-task", destination: "/guide/quickstart", permanent: false },
      { source: "/start/05-first-legal-task", destination: "/guide/quickstart", permanent: false },
      { source: "/start/basics/06-prompt-formula", destination: "/guide/conversation", permanent: false },
      { source: "/start/06-prompt-formula", destination: "/guide/conversation", permanent: false },
      { source: "/start/basics/07-security-boundary", destination: "/support/data-security", permanent: false },
      { source: "/start/07-security-boundary", destination: "/support/data-security", permanent: false },
      // Legacy Workflows routes
      { source: "/workflows", destination: "/legal/files-and-evidence", permanent: false },
      { source: "/workflows/01-case-file-organization", destination: "/legal/files-and-evidence", permanent: false },
      { source: "/workflows/case-prep/01-case-file-organization", destination: "/legal/files-and-evidence", permanent: false },
      { source: "/workflows/07-claim-evidence-mapping", destination: "/legal/files-and-evidence", permanent: false },
      { source: "/workflows/case-prep/07-claim-evidence-mapping", destination: "/legal/files-and-evidence", permanent: false },
      { source: "/workflows/02-browser-law-search", destination: "/legal/law-and-cases", permanent: false },
      { source: "/workflows/case-prep/02-browser-law-search", destination: "/legal/law-and-cases", permanent: false },
      { source: "/workflows/06-enforcement-analysis", destination: "/legal/enforcement-plan", permanent: false },
      { source: "/workflows/execution-audit/06-enforcement-analysis", destination: "/legal/enforcement-plan", permanent: false },
      { source: "/workflows/08-interest-calculation", destination: "/legal/interest-and-money", permanent: false },
      { source: "/workflows/execution-audit/08-interest-calculation", destination: "/legal/interest-and-money", permanent: false },
      { source: "/workflows/10-investigation-order", destination: "/legal/legal-documents", permanent: false },
      { source: "/workflows/execution-audit/10-investigation-order", destination: "/legal/legal-documents", permanent: false },
      { source: "/workflows/13-qcc-enterprise-data", destination: "/legal/company-check", permanent: false },
      { source: "/workflows/execution-audit/13-qcc-enterprise-data", destination: "/legal/company-check", permanent: false },
      { source: "/workflows/14-enterprise-investigation-boundaries", destination: "/legal/company-check", permanent: false },
      { source: "/workflows/execution-audit/14-enterprise-investigation-boundaries", destination: "/legal/company-check", permanent: false },
      { source: "/workflows/03-computer-control-office", destination: "/connect/browser-and-computer", permanent: false },
      { source: "/workflows/interactive-agents/03-computer-control-office", destination: "/connect/browser-and-computer", permanent: false },
      { source: "/workflows/04-multi-step-workflows", destination: "/guide/conversation", permanent: false },
      { source: "/workflows/interactive-agents/04-multi-step-workflows", destination: "/guide/conversation", permanent: false },
      { source: "/workflows/05-scheduled-monitoring", destination: "/connect/scheduled-tasks", permanent: false },
      { source: "/workflows/interactive-agents/05-scheduled-monitoring", destination: "/connect/scheduled-tasks", permanent: false },
      { source: "/workflows/09-legal-documents", destination: "/legal/legal-documents", permanent: false },
      { source: "/workflows/document-delivery/09-legal-documents", destination: "/legal/legal-documents", permanent: false },
      { source: "/workflows/11-legal-opinion-dual", destination: "/legal/legal-opinion", permanent: false },
      { source: "/workflows/document-delivery/11-legal-opinion-dual", destination: "/legal/legal-opinion", permanent: false },
      { source: "/workflows/12-firm-branding-customization", destination: "/legal/opinion-branding", permanent: false },
      { source: "/workflows/document-delivery/12-firm-branding-customization", destination: "/legal/opinion-branding", permanent: false },
      { source: "/workflows/document-delivery/13-court-drafting", destination: "/legal/legal-documents", permanent: false },
      // Legacy Recipes routes
      { source: "/recipes", destination: "/scenarios/case-walkthroughs", permanent: false },
      { source: "/recipes/:path*", destination: "/scenarios/case-walkthroughs", permanent: false },
      // Legacy Manual routes
      { source: "/manual", destination: "/support/faq", permanent: false },
      { source: "/manual/01-legal-prompt-cheatsheet", destination: "/scenarios/quick-prompts", permanent: false },
      { source: "/manual/02-mcp-tools-and-skills", destination: "/guide/results", permanent: false },
      { source: "/manual/03-supreme-court-ai-compliance", destination: "/support/ai-compliance", permanent: false },
      { source: "/manual/04-troubleshooting-faq", destination: "/support/faq", permanent: false },
      { source: "/manual/05-intellectual-property", destination: "/support/intellectual-property", permanent: false },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Keep plain .ts out of pageExtensions so Next 15's route-export validation
  // doesn't treat Nextra's _meta.ts files as pages (Nextra discovers them itself).
  pageExtensions: ["tsx"],
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.join(__dirname, "src"),
      "@theguild/remark-mermaid/mermaid": path.join(
        __dirname,
        "src/components/Mermaid.tsx"
      ),
    };
    return config;
  },
  experimental: {
    mdxRs: true,
  },
});

export default config;
