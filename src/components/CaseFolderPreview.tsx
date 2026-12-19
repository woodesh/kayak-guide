const SUBFOLDERS = [
  {
    name: "01_原始材料",
    badge: "原件不动",
    desc: "存放收到的原件扫描件、判决书、回单、聊天截图，留作底稿不做修改",
  },
  {
    name: "02_工作副本",
    badge: "整理加工",
    desc: "让助手在这里分类重命名、识别扫描件、生成对账表和中间草稿",
  },
  {
    name: "03_交付成果",
    badge: "对外交付",
    desc: "集中保存最终要交出去的申请书、带公式 Excel、法律意见书",
  },
];

const FolderIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
);

export const CaseFolderPreview = () => (
  <div className="my-6 overflow-hidden rounded-2xl border border-outline-subtle bg-background">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-subtle bg-container/40 px-5 py-3 dark:bg-container/70">
      <div className="flex min-w-0 items-center gap-2.5">
        <FolderIcon className="size-4 shrink-0 text-primary" />
        <span className="truncate text-sm font-semibold leading-5 text-primary">
          甲公司诉乙公司货款纠纷
        </span>
      </div>
      <span className="shrink-0 text-xs leading-4 text-secondary">
        本机案件专属目录
      </span>
    </div>

    <div className="divide-y divide-outline-subtle/70 px-5 py-1">
      {SUBFOLDERS.map((folder) => (
        <div key={folder.name} className="py-3.5 pl-2 sm:pl-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <FolderIcon className="size-4 shrink-0 text-secondary" />
            <span className="text-sm font-semibold leading-5 text-primary">
              {folder.name}
            </span>
            <span className="inline-flex items-center rounded-[5px] border border-outline-subtle bg-container/55 px-1.5 py-[2px] text-[11px] font-medium leading-[15px] text-secondary">
              {folder.badge}
            </span>
          </div>
          <div className="mt-1.5 pl-[26px] text-[13.5px] leading-6 text-secondary">
            {folder.desc}
          </div>
        </div>
      ))}
    </div>
  </div>
);
