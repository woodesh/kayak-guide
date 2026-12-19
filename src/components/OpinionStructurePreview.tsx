import { useState } from "react";

type EditionKey = "professional" | "consultation";

interface SubItem {
  label: string;
  desc: string;
}

interface Chapter {
  num?: string;
  title: string;
  desc?: string;
  optional?: boolean;
  subs?: SubItem[];
}

const EDITIONS: Record<
  EditionKey,
  {
    tabLabel: string;
    hint: string;
    docTitle: string;
    editionSubtitle: string;
    meta: { label: string; value: string }[];
    chapters: Chapter[];
    appendix?: { title: string; desc: string };
    footerNote: string;
  }
> = {
  professional: {
    tabLabel: "专业版",
    hint: "签约付费后正式交付 · 不附报价页",
    docTitle: "关于终本后恢复执行与新账户线索事宜的法律意见书",
    editionSubtitle: "专业版",
    meta: [
      {
        label: "审查对象",
        value: "恢复执行时效、新账户线索核查及下一步办理路径",
      },
      { label: "致送对象", value: "示例甲有限公司" },
      { label: "出具机构", value: "您的律师事务所全称" },
      { label: "拟出具日期", value: "2026 年 12 月 18 日" },
    ],
    chapters: [
      {
        num: "一、",
        title: "委托事项与案件情况",
        subs: [
          { label: "1.", desc: "委托人咨询的核心问题与当前执行程序状态" },
          {
            label: "2.",
            desc: "现有材料范围与事实状态（区分材料记载、客户陈述与未知待核事项）",
          },
        ],
      },
      {
        num: "二、",
        title: "法律分析",
        subs: [
          {
            label: "（一）",
            desc: "法律依据：现行有效法规、司法解释与地方口径",
          },
          {
            label: "（二）",
            desc: "条文释义：规则含义、规范衔接、适用条件与例外边界",
          },
          {
            label: "（三）",
            desc: "类案参考：可核验案号、裁判理由、相似点与迁移边界（不限案例数）",
          },
          {
            label: "（四）",
            desc: "本案法律论证：证据证明能力、反方可能抗辩及回应理由",
          },
        ],
      },
      {
        title: "案件专题（按需独立成章）",
        optional: true,
        desc: "复杂案件涉及多主体追责、特定财产或程序障碍时自动单列专题，简单案件不强行增设",
      },
      {
        num: "三、",
        title: "处理方案",
        desc: "首选路径、并行动作、备选方案与转换条件，附证据安排与调查方向",
      },
      {
        num: "四、",
        title: "风险提示",
        desc: "核心障碍、不利后果及针对性应对安排",
      },
      {
        num: "五、",
        title: "结论",
        desc: "逐项明确回答委托问题与决定性前提",
      },
      {
        num: "六、",
        title: "特别声明",
        desc: "交代审查材料范围、用途与事实变化对结论的影响",
      },
    ],
    footerNote: "正文后接本所定制封底，不附服务报价页",
  },
  consultation: {
    tabLabel: "咨询版",
    hint: "签约付费前谈案使用 · 自动附本所报价页",
    docTitle: "关于终本后恢复执行与新账户线索事宜的法律意见书",
    editionSubtitle: "咨询版",
    meta: [
      {
        label: "审查对象",
        value: "恢复执行时效、新账户线索核查及当前办理选择",
      },
      { label: "致送对象", value: "示例甲有限公司" },
      { label: "出具机构", value: "您的律师事务所全称" },
      { label: "拟出具日期", value: "2026 年 12 月 18 日" },
    ],
    chapters: [
      {
        num: "一、",
        title: "事实概要与委托问题",
        desc: "直奔核心委托问题与决定性事实，集中说明现有材料边界与未知事项",
      },
      {
        num: "二、",
        title: "法律分析",
        subs: [
          { label: "（一）", desc: "关键法律依据：直接支撑当前判断的现行规范" },
          {
            label: "（二）",
            desc: "关键条文释义：决定办理方向的核心条件与例外",
          },
          {
            label: "（三）",
            desc: "精选类案：最多精选 2 个最贴切的可核验案例（无贴切宁缺毋滥）",
          },
          { label: "（四）", desc: "本案判断：给出明确倾向与决定性理由" },
        ],
      },
      {
        num: "三、",
        title: "办理建议与主要风险",
        desc: "当前优先动作、先后顺序、主要障碍与重大风险提示（绝不为成交隐瞒风险）",
      },
      {
        num: "四、",
        title: "结论",
        desc: "简明回答客户当前如何选择，末尾附简短材料范围与用途声明",
      },
    ],
    appendix: {
      title: "独立附页：法律服务收费方案",
      desc: "落款后自动另起一页展示本所已确认的收费标准（民商诉讼按档位自动核算本案代理费；执行代理单独列明，不进入法律正文）。",
    },
    footerNote: "独立报价附页后接本所定制封底",
  },
};

export const OpinionStructurePreview = () => {
  const [edition, setEdition] = useState<EditionKey>("consultation");
  const doc = EDITIONS[edition];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-outline-subtle bg-background">
      {/* Integrated Minimal Underline Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-outline-subtle bg-container/35 px-5 dark:bg-container/70 sm:px-7">
        <div
          className="flex items-center gap-6"
          role="tablist"
          aria-label="切换法律意见书版本结构"
        >
          {(["consultation", "professional"] as EditionKey[]).map((key) => {
            const item = EDITIONS[key];
            const active = edition === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setEdition(key)}
                className={
                  active
                    ? "relative py-3.5 text-[13.5px] font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-primary"
                    : "relative py-3.5 text-[13.5px] font-medium text-secondary transition-colors hover:text-primary"
                }
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
        <span className="py-2.5 text-xs text-secondary">{doc.hint}</span>
      </div>

      {/* Crisp Paper Document Surface */}
      <div className="px-6 py-7 sm:px-9 sm:py-8">
        {/* Centered Formal Title */}
        <div className="border-b border-outline-subtle pb-5 text-center">
          <div className="text-[18px] font-semibold leading-snug tracking-[-0.01em] text-primary sm:text-[20px]">
            {doc.docTitle}
          </div>
          <div className="mt-1.5 text-[13px] font-medium text-secondary">
            （{doc.editionSubtitle}）
          </div>
        </div>

        {/* Clean Aligned Metadata Grid */}
        <div className="mt-5 grid gap-x-8 gap-y-2 rounded-xl bg-container/45 px-4 py-3.5 text-[13px] leading-6 dark:bg-container sm:grid-cols-2 sm:px-5">
          {doc.meta.map((item) => (
            <div key={item.label} className="grid grid-cols-[4.5rem_1fr] gap-2">
              <span className="text-secondary">{item.label}</span>
              <span className="font-medium text-primary/90">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Chapters */}
        <div className="mt-7 space-y-5">
          {doc.chapters.map((chapter) =>
            chapter.optional ? (
              <div
                key={chapter.title}
                className="rounded-xl border border-dashed border-outline px-4 py-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[14px] font-semibold leading-5 text-primary">
                    {chapter.title}
                  </span>
                  <span className="inline-flex items-center rounded-[5px] border border-outline-subtle bg-container/55 px-1.5 py-[2px] text-[11px] font-medium leading-[15px] text-secondary">
                    可选
                  </span>
                </div>
                {chapter.desc ? (
                  <div className="mt-1 text-[13.5px] leading-6 text-secondary">
                    {chapter.desc}
                  </div>
                ) : null}
              </div>
            ) : (
              <div key={chapter.title}>
                <div className="text-[15px] font-semibold text-primary">
                  {chapter.num}
                  {chapter.title}
                </div>
                {chapter.desc ? (
                  <div className="mt-1 pl-6 text-[13.5px] leading-6 text-secondary">
                    {chapter.desc}
                  </div>
                ) : null}
                {chapter.subs ? (
                  <div className="mt-2 space-y-1.5 pl-6">
                    {chapter.subs.map((sub) => (
                      <div
                        key={sub.label}
                        className="flex items-baseline gap-1.5 text-[13.5px] leading-6 text-primary/80"
                      >
                        <span className="shrink-0 font-medium text-primary">
                          {sub.label}
                        </span>
                        <span>{sub.desc}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )
          )}
        </div>

        {/* Consultation Pricing Appendix */}
        {doc.appendix ? (
          <div className="mt-6 rounded-xl border border-dashed border-outline bg-container/35 px-4 py-3.5 dark:bg-container/70">
            <div className="text-[13.5px] font-semibold text-primary">
              {doc.appendix.title}
            </div>
            <div className="mt-1 text-[13px] leading-6 text-secondary">
              {doc.appendix.desc}
            </div>
          </div>
        ) : null}

        {/* Minimal Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-outline-subtle pt-3.5 text-xs text-secondary">
          <span>{doc.footerNote}</span>
          <span>支持一键交付 Word / PDF</span>
        </div>
      </div>
    </div>
  );
};
