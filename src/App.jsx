import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "ai-stack-reset-board-day8-state";
const HORIZON_DAYS = 45;

const STAGES = [
  { id: "research", zh: "调研", en: "Research" },
  { id: "writing", zh: "写作", en: "Writing" },
  { id: "design", zh: "设计", en: "Design" },
  { id: "build", zh: "开发", en: "Build" },
  { id: "meetings", zh: "会议", en: "Meetings" },
  { id: "automation", zh: "自动化", en: "Automation" },
];

const CATEGORIES = [
  { value: "assistant", zh: "对话助手", en: "Assistant" },
  { value: "research", zh: "搜索调研", en: "Research" },
  { value: "design", zh: "设计原型", en: "Design" },
  { value: "coding", zh: "编码开发", en: "Coding" },
  { value: "docs", zh: "文档知识", en: "Docs" },
  { value: "meeting", zh: "会议协作", en: "Meetings" },
  { value: "automation", zh: "自动化", en: "Automation" },
];

const PRICING = [
  { value: "monthly", zh: "月付", en: "Monthly" },
  { value: "annual", zh: "年付", en: "Annual" },
];

const USAGE = [
  { value: 1, zh: "几乎不用", en: "Rarely" },
  { value: 2, zh: "偶尔", en: "Sometimes" },
  { value: 3, zh: "每周", en: "Weekly" },
  { value: 4, zh: "高频", en: "Frequent" },
  { value: 5, zh: "每天多次", en: "Daily" },
];

const SCENARIO_ORDER = ["lean", "core", "explore"];

const copy = {
  zh: {
    eyebrow: "把 AI 工具栈用回可持续状态",
    title: "AI 工具栈瘦身指挥台",
    subtitle:
      "盘点你正在付费和依赖的工具，识别功能重叠、低使用率和即将续费风险，再生成一个更克制、更实用的保留方案。",
    chipOne: "工具清单与续费提醒",
    chipTwo: "流程覆盖与重叠诊断",
    chipThree: "场景对比与导出 Memo",
    loadDemo: "载入示例",
    resetWorkspace: "清空当前",
    importJson: "导入 JSON",
    exportJson: "导出 JSON",
    saveSnapshot: "保存快照",
    copyMemo: "复制 Memo",
    language: "EN",
    metricSpend: "当前月等效支出",
    metricRenewals: "45 天内续费",
    metricOverlap: "高重叠工具",
    metricSavings: "Lean 方案年省",
    step1: "Step 1",
    step2: "Step 2",
    step3: "Step 3",
    step4: "Step 4",
    intakeTitle: "工具清单与录入",
    intakeHint: "先把你真实在用、准备续费或犹豫是否保留的工具录进来。",
    formTitle: "新增或更新一个工具",
    inventoryTitle: "已记录工具",
    coverageTitle: "流程覆盖与重叠诊断",
    coverageHint: "找出哪些阶段覆盖不足，哪些地方其实花了两份甚至三份钱做同一件事。",
    stageCoverage: "流程覆盖",
    overlapTitle: "高重叠提示",
    spendByCategory: "按类别月支出",
    scenarioTitle: "瘦身方案实验室",
    scenarioHint: "用 Lean / Core / Explore 三种策略比较成本、覆盖和风险，不要凭感觉删订阅。",
    renewalTitle: "续费窗口与决策 Memo",
    renewalHint: "把即将续费的风险点和推荐动作压缩成一份可以发给自己或团队的简报。",
    renewalsSoon: "即将续费",
    memoTitle: "决策 Memo 预览",
    historyTitle: "历史快照",
    compareTitle: "快照对比",
    emptyInventory: "还没有工具。先加载示例，或者手动录入你当前的 AI 工具栈。",
    emptyOverlap: "当前没有明显的高重叠组合。",
    emptyRenewal: "45 天内没有即将续费的工具，窗口相对安全。",
    emptySnapshots: "还没有保存过快照。",
    emptyCompare: "选择一个快照后，这里会显示当前版本与历史版本的差异。",
    toolName: "工具名称",
    vendor: "厂商 / 产品",
    category: "类别",
    pricing: "计费方式",
    cost: "价格",
    renewalDate: "下次续费日期",
    lastUsed: "最近一次使用",
    usage: "使用频率",
    uniqueValue: "独特价值",
    friction: "切换摩擦",
    teamCoverage: "团队依赖度",
    notes: "备注",
    saveTool: "保存工具",
    stages: "覆盖流程",
    monthlyEquivalent: "月等效",
    annualEquivalent: "年成本",
    keep: "保留",
    watch: "观察",
    cancel: "取消候选",
    keepReason: "高频且有独特价值",
    watchReason: "先观察，再决定是否续费",
    cancelReason: "重叠高、使用低或成本压力过大",
    lean: "Lean 极简栈",
    core: "Core 主力栈",
    explore: "Explore 扩展栈",
    toolCount: "工具数",
    monthlyCost: "月成本",
    yearlyCost: "年成本",
    coveredStages: "覆盖流程",
    uncoveredStages: "缺口流程",
    savings: "相比当前节省",
    selectScenario: "使用这个方案生成 Memo",
    selectedScenario: "当前用于 Memo 的方案",
    riskLabel: "风险",
    safeLabel: "偏稳",
    loadSnapshot: "载入",
    deleteSnapshot: "删除",
    scenarioRecommended: "推荐策略",
    importSuccess: "JSON 已导入。",
    exportSuccess: "JSON 已导出。",
    snapshotSaved: "快照已保存。",
    memoCopied: "Memo 已复制。",
    workspaceCleared: "当前工作区已清空。",
    demoLoaded: "示例数据已载入。",
    compareSpend: "月成本变化",
    compareTools: "工具数量变化",
    compareCoverage: "覆盖流程变化",
    compareRenewals: "即将续费变化",
    upcomingTag: "即将续费",
    mustAct: "优先处理",
    healthyStage: "覆盖稳定",
    weakStage: "需要补位",
    deleteTool: "删除",
    importLabel: "从备份恢复",
    beginnerGuide: "小白使用文档",
    editTool: "编辑",
  },
  en: {
    eyebrow: "Make your AI tool stack sustainable again",
    title: "AI Stack Reset Board",
    subtitle:
      "Audit the tools you pay for and depend on, detect overlap, low-use subscriptions, and risky renewal windows, then build a leaner operating stack.",
    chipOne: "Inventory and renewal tracking",
    chipTwo: "Workflow coverage and overlap diagnosis",
    chipThree: "Scenario compare and export memo",
    loadDemo: "Load Demo",
    resetWorkspace: "Reset Current",
    importJson: "Import JSON",
    exportJson: "Export JSON",
    saveSnapshot: "Save Snapshot",
    copyMemo: "Copy Memo",
    language: "中文",
    metricSpend: "Current monthly equivalent",
    metricRenewals: "Renewing within 45 days",
    metricOverlap: "High-overlap tools",
    metricSavings: "Lean annual savings",
    step1: "Step 1",
    step2: "Step 2",
    step3: "Step 3",
    step4: "Step 4",
    intakeTitle: "Inventory and intake",
    intakeHint: "Start by listing the tools you truly use, renew, or are unsure whether to keep.",
    formTitle: "Add or update a tool",
    inventoryTitle: "Tracked tools",
    coverageTitle: "Workflow coverage and overlap",
    coverageHint: "See which workflow stages are under-covered and where you are paying two or three times for similar capability.",
    stageCoverage: "Stage coverage",
    overlapTitle: "High overlap signals",
    spendByCategory: "Monthly spend by category",
    scenarioTitle: "Scenario lab",
    scenarioHint: "Compare Lean, Core, and Explore plans by cost, coverage, and risk instead of canceling subscriptions by instinct.",
    renewalTitle: "Renewal window and decision memo",
    renewalHint: "Compress the near-term renewal risks and recommended actions into a memo you can send to yourself or a team.",
    renewalsSoon: "Upcoming renewals",
    memoTitle: "Decision memo preview",
    historyTitle: "Saved snapshots",
    compareTitle: "Snapshot compare",
    emptyInventory: "No tools yet. Load the demo or add the tools in your current AI stack.",
    emptyOverlap: "No obvious high-overlap pairs right now.",
    emptyRenewal: "No renewals are due within 45 days, so the window is relatively calm.",
    emptySnapshots: "No snapshots have been saved yet.",
    emptyCompare: "Choose a snapshot to compare the current board against a previous version.",
    toolName: "Tool name",
    vendor: "Vendor / product",
    category: "Category",
    pricing: "Billing",
    cost: "Price",
    renewalDate: "Next renewal date",
    lastUsed: "Last used",
    usage: "Usage frequency",
    uniqueValue: "Unique value",
    friction: "Switching friction",
    teamCoverage: "Team dependency",
    notes: "Notes",
    saveTool: "Save Tool",
    stages: "Covered stages",
    monthlyEquivalent: "Monthly equivalent",
    annualEquivalent: "Yearly cost",
    keep: "Keep",
    watch: "Watch",
    cancel: "Cancel candidate",
    keepReason: "High usage with differentiated value",
    watchReason: "Watch for one more cycle before renewing",
    cancelReason: "Too much overlap, low usage, or unjustified cost pressure",
    lean: "Lean stack",
    core: "Core stack",
    explore: "Explore stack",
    toolCount: "Tools",
    monthlyCost: "Monthly cost",
    yearlyCost: "Yearly cost",
    coveredStages: "Covered stages",
    uncoveredStages: "Missing stages",
    savings: "Savings vs. current",
    selectScenario: "Use this scenario for the memo",
    selectedScenario: "Scenario used in the memo",
    riskLabel: "Risk",
    safeLabel: "Stable",
    loadSnapshot: "Load",
    deleteSnapshot: "Delete",
    scenarioRecommended: "Recommended scenario",
    importSuccess: "JSON imported.",
    exportSuccess: "JSON exported.",
    snapshotSaved: "Snapshot saved.",
    memoCopied: "Memo copied.",
    workspaceCleared: "Current workspace cleared.",
    demoLoaded: "Demo data loaded.",
    compareSpend: "Monthly spend delta",
    compareTools: "Tool count delta",
    compareCoverage: "Coverage delta",
    compareRenewals: "Renewal delta",
    upcomingTag: "Renewing soon",
    mustAct: "Act soon",
    healthyStage: "Stable coverage",
    weakStage: "Needs backup",
    deleteTool: "Delete",
    importLabel: "Restore from backup",
    beginnerGuide: "Beginner Guide",
    editTool: "Edit",
  },
};

const demoTools = [
  {
    id: crypto.randomUUID(),
    name: "ChatGPT Team",
    vendor: "OpenAI",
    category: "assistant",
    pricing: "monthly",
    cost: 30,
    renewalDate: "2026-05-08",
    lastUsed: "2026-04-24",
    usage: 5,
    uniqueValue: 4,
    friction: 2,
    teamCoverage: 4,
    stages: ["research", "writing", "build"],
    notes: "Main drafting and coding copilot for the team.",
  },
  {
    id: crypto.randomUUID(),
    name: "Claude Pro",
    vendor: "Anthropic",
    category: "assistant",
    pricing: "monthly",
    cost: 20,
    renewalDate: "2026-05-02",
    lastUsed: "2026-04-18",
    usage: 3,
    uniqueValue: 3,
    friction: 2,
    teamCoverage: 2,
    stages: ["writing", "build"],
    notes: "Used mostly when long-context review is needed.",
  },
  {
    id: crypto.randomUUID(),
    name: "Perplexity Pro",
    vendor: "Perplexity",
    category: "research",
    pricing: "monthly",
    cost: 20,
    renewalDate: "2026-04-29",
    lastUsed: "2026-04-20",
    usage: 4,
    uniqueValue: 4,
    friction: 1,
    teamCoverage: 3,
    stages: ["research", "writing"],
    notes: "Best when answer traceability matters.",
  },
  {
    id: crypto.randomUUID(),
    name: "Figma Pro",
    vendor: "Figma",
    category: "design",
    pricing: "annual",
    cost: 180,
    renewalDate: "2026-05-15",
    lastUsed: "2026-04-17",
    usage: 2,
    uniqueValue: 4,
    friction: 3,
    teamCoverage: 4,
    stages: ["design", "meetings"],
    notes: "Needed for design handoff, but usage is not daily.",
  },
  {
    id: crypto.randomUUID(),
    name: "Cursor Pro",
    vendor: "Cursor",
    category: "coding",
    pricing: "monthly",
    cost: 20,
    renewalDate: "2026-05-04",
    lastUsed: "2026-04-24",
    usage: 5,
    uniqueValue: 3,
    friction: 2,
    teamCoverage: 5,
    stages: ["build", "automation"],
    notes: "High daily usage, but overlaps with other coding copilots.",
  },
  {
    id: crypto.randomUUID(),
    name: "Notion AI",
    vendor: "Notion",
    category: "docs",
    pricing: "monthly",
    cost: 12,
    renewalDate: "2026-05-11",
    lastUsed: "2026-04-09",
    usage: 2,
    uniqueValue: 2,
    friction: 1,
    teamCoverage: 3,
    stages: ["writing", "meetings"],
    notes: "Mostly used for summaries, overlaps with assistant tools.",
  },
  {
    id: crypto.randomUUID(),
    name: "Zapier Starter",
    vendor: "Zapier",
    category: "automation",
    pricing: "monthly",
    cost: 29.99,
    renewalDate: "2026-04-30",
    lastUsed: "2026-03-18",
    usage: 1,
    uniqueValue: 2,
    friction: 1,
    teamCoverage: 1,
    stages: ["automation"],
    notes: "Trial workflow still running, but little active usage.",
  },
];

const defaultForm = {
  name: "",
  vendor: "",
  category: "assistant",
  pricing: "monthly",
  cost: "20",
  renewalDate: "2026-05-10",
  lastUsed: "2026-04-24",
  usage: "3",
  uniqueValue: "3",
  friction: "2",
  teamCoverage: "2",
  stages: ["research", "writing"],
  notes: "",
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function toMonthlyEquivalent(tool) {
  return tool.pricing === "annual" ? tool.cost / 12 : tool.cost;
}

function formatCurrency(value) {
  return `$${value.toFixed(value >= 100 ? 0 : 2)}`;
}

function daysUntil(dateString) {
  if (!dateString) {
    return 9999;
  }
  const today = new Date("2026-04-25T00:00:00");
  const target = new Date(`${dateString}T00:00:00`);
  return Math.round((target - today) / 86400000);
}

function daysSince(dateString) {
  if (!dateString) {
    return 9999;
  }
  const today = new Date("2026-04-25T00:00:00");
  const target = new Date(`${dateString}T00:00:00`);
  return Math.round((today - target) / 86400000);
}

function normalizeTool(tool) {
  return {
    ...tool,
    cost: Number(tool.cost),
    usage: Number(tool.usage),
    uniqueValue: Number(tool.uniqueValue),
    friction: Number(tool.friction),
    teamCoverage: Number(tool.teamCoverage),
    stages: [...tool.stages],
  };
}

function getCategoryLabel(language, value) {
  const category = CATEGORIES.find((item) => item.value === value);
  return category ? category[language] : value;
}

function getStageLabel(language, stageId) {
  const stage = STAGES.find((item) => item.id === stageId);
  return stage ? stage[language] : stageId;
}

function getPricingLabel(language, value) {
  const plan = PRICING.find((item) => item.value === value);
  return plan ? plan[language] : value;
}

function recommendationFromScore(score, overlap, tool) {
  const renewal = daysUntil(tool.renewalDate);
  if (score >= 72 && overlap <= 2) {
    return "keep";
  }
  if (score <= 48 || (renewal <= 21 && tool.usage <= 2 && overlap >= 2)) {
    return "cancel";
  }
  return "watch";
}

function buildMemo(language, scenario, derived) {
  if (!scenario) {
    return "";
  }
  const lines = [];
  lines.push(
    language === "zh"
      ? `# ${scenario.label} 决策 Memo`
      : `# ${scenario.label} Decision Memo`
  );
  lines.push("");
  lines.push(
    language === "zh"
      ? `- 工具数量：${scenario.tools.length}`
      : `- Tool count: ${scenario.tools.length}`
  );
  lines.push(
    language === "zh"
      ? `- 月等效成本：${formatCurrency(scenario.monthlyCost)}`
      : `- Monthly equivalent: ${formatCurrency(scenario.monthlyCost)}`
  );
  lines.push(
    language === "zh"
      ? `- 年成本：${formatCurrency(scenario.yearlyCost)}`
      : `- Yearly cost: ${formatCurrency(scenario.yearlyCost)}`
  );
  lines.push(
    language === "zh"
      ? `- 相比当前预计年省：${formatCurrency(scenario.savingsVsCurrent)}`
      : `- Estimated yearly savings vs current: ${formatCurrency(scenario.savingsVsCurrent)}`
  );
  lines.push("");
  lines.push(language === "zh" ? "## 建议保留" : "## Recommended to keep");
  scenario.tools.forEach((tool) => {
    lines.push(
      language === "zh"
        ? `- ${tool.name}：覆盖 ${tool.stageLabels.join(" / ")}，推荐动作为 ${tool.recommendationLabel}`
        : `- ${tool.name}: covers ${tool.stageLabels.join(" / ")} and is marked ${tool.recommendationLabel}`
    );
  });
  lines.push("");
  lines.push(language === "zh" ? "## 需要特别处理" : "## Immediate actions");
  derived.upcomingRenewals.slice(0, 5).forEach((tool) => {
    lines.push(
      language === "zh"
        ? `- ${tool.name}：${tool.daysUntilRenewal} 天内续费，建议在续费前确认是否继续保留`
        : `- ${tool.name}: renews in ${tool.daysUntilRenewal} days, so confirm the decision before the billing date`
    );
  });
  if (!derived.upcomingRenewals.length) {
    lines.push(language === "zh" ? "- 当前没有紧迫续费窗口。" : "- There is no urgent renewal window right now.");
  }
  lines.push("");
  lines.push(language === "zh" ? "## 流程缺口" : "## Workflow gaps");
  if (!scenario.uncoveredStages.length) {
    lines.push(language === "zh" ? "- 当前方案没有明显流程缺口。" : "- No major workflow gaps in this scenario.");
  } else {
    scenario.uncoveredStages.forEach((stage) => {
      lines.push(
        language === "zh"
          ? `- ${stage}：这个流程还没有稳定覆盖，删订阅前要确认是否已有其他替代。`
          : `- ${stage}: this stage is not stably covered, so confirm the fallback before removing tools.`
      );
    });
  }
  return lines.join("\n");
}

function buildSnapshotsCompare(language, currentDerived, snapshot) {
  if (!snapshot) {
    return null;
  }
  const currentCoverage = currentDerived.coveredStageIds.length;
  const snapshotCoverage = snapshot.coveredStageIds.length;
  return [
    {
      label: language === "zh" ? copy.zh.compareSpend : copy.en.compareSpend,
      value: `${currentDerived.totalMonthly >= snapshot.totalMonthly ? "+" : ""}${formatCurrency(currentDerived.totalMonthly - snapshot.totalMonthly)}`,
    },
    {
      label: language === "zh" ? copy.zh.compareTools : copy.en.compareTools,
      value: `${currentDerived.tools.length - snapshot.tools.length >= 0 ? "+" : ""}${currentDerived.tools.length - snapshot.tools.length}`,
    },
    {
      label: language === "zh" ? copy.zh.compareCoverage : copy.en.compareCoverage,
      value: `${currentCoverage - snapshotCoverage >= 0 ? "+" : ""}${currentCoverage - snapshotCoverage}`,
    },
    {
      label: language === "zh" ? copy.zh.compareRenewals : copy.en.compareRenewals,
      value: `${currentDerived.upcomingRenewals.length - snapshot.upcomingRenewals.length >= 0 ? "+" : ""}${currentDerived.upcomingRenewals.length - snapshot.upcomingRenewals.length}`,
    },
  ];
}

function buildExportState(state) {
  return {
    language: state.language,
    tools: state.tools,
    snapshots: state.snapshots,
    selectedScenario: state.selectedScenario,
    compareSnapshotId: state.compareSnapshotId,
  };
}

function downloadJson(filename, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        language: "zh",
        tools: [],
        snapshots: [],
        selectedScenario: "core",
        compareSnapshotId: "",
      };
    }
    const parsed = JSON.parse(raw);
    return {
      language: parsed.language || "zh",
      tools: Array.isArray(parsed.tools) ? parsed.tools.map(normalizeTool) : [],
      snapshots: Array.isArray(parsed.snapshots) ? parsed.snapshots : [],
      selectedScenario: parsed.selectedScenario || "core",
      compareSnapshotId: parsed.compareSnapshotId || "",
    };
  } catch (_error) {
    return {
      language: "zh",
      tools: [],
      snapshots: [],
      selectedScenario: "core",
      compareSnapshotId: "",
    };
  }
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState("");
  const [notice, setNotice] = useState("");

  const language = state.language;
  const t = copy[language];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("demo") !== "1") {
      return;
    }
    setState((current) => ({
      ...current,
      language: params.get("lang") === "en" ? "en" : current.language,
      tools: demoTools.map(normalizeTool),
      selectedScenario: params.get("scenario") || "core",
    }));
  }, []);

  const derived = useMemo(() => {
    const tools = state.tools.map((tool) => {
      const overlapPartners = state.tools
        .filter((candidate) => candidate.id !== tool.id)
        .map((candidate) => {
          const sharedStages = candidate.stages.filter((stage) => tool.stages.includes(stage));
          return { candidate, sharedCount: sharedStages.length };
        })
        .filter((entry) => entry.sharedCount >= 2 || (entry.candidate.category === tool.category && entry.sharedCount >= 1));

      const monthlyEquivalent = toMonthlyEquivalent(tool);
      const overlap = overlapPartners.length;
      const recency = daysSince(tool.lastUsed);
      const usageValue = tool.usage * 11;
      const uniqueValue = tool.uniqueValue * 10;
      const teamValue = tool.teamCoverage * 6;
      const recencyValue = recency <= 7 ? 12 : recency <= 30 ? 8 : recency <= 60 ? 3 : -4;
      const costPenalty = Math.min(monthlyEquivalent, 60) * 0.45;
      const frictionPenalty = tool.friction * 5;
      const overlapPenalty = overlap * 7;
      const renewalPenalty = daysUntil(tool.renewalDate) <= 21 ? 6 : 0;
      const health = clamp(
        Math.round(
          44 + usageValue + uniqueValue + teamValue + recencyValue - costPenalty - frictionPenalty - overlapPenalty - renewalPenalty
        ),
        0,
        100
      );
      const recommendation = recommendationFromScore(health, overlap, tool);

      return {
        ...tool,
        stageLabels: tool.stages.map((stage) => getStageLabel(language, stage)),
        categoryLabel: getCategoryLabel(language, tool.category),
        pricingLabel: getPricingLabel(language, tool.pricing),
        monthlyEquivalent,
        yearlyEquivalent: monthlyEquivalent * 12,
        daysUntilRenewal: daysUntil(tool.renewalDate),
        health,
        overlap,
        overlapPartners,
        recommendation,
        recommendationLabel: t[recommendation],
      };
    });

    const overlapPairs = [];
    tools.forEach((tool) => {
      tool.overlapPartners.forEach((partner) => {
        if (tool.id < partner.candidate.id) {
          overlapPairs.push({
            id: `${tool.id}-${partner.candidate.id}`,
            left: tool.name,
            right: partner.candidate.name,
            sharedCount: partner.sharedCount,
            monthlyEquivalent: tool.monthlyEquivalent + toMonthlyEquivalent(partner.candidate),
          });
        }
      });
    });

    const stageCoverage = STAGES.map((stage) => {
      const coveredBy = tools.filter((tool) => tool.stages.includes(stage.id));
      const keepCount = coveredBy.filter((tool) => tool.recommendation === "keep").length;
      return {
        ...stage,
        coveredBy,
        keepCount,
      };
    });

    const spendByCategory = CATEGORIES.map((category) => {
      const items = tools.filter((tool) => tool.category === category.value);
      return {
        ...category,
        total: items.reduce((sum, item) => sum + item.monthlyEquivalent, 0),
        count: items.length,
      };
    }).filter((entry) => entry.count > 0);

    const currentMonthly = tools.reduce((sum, tool) => sum + tool.monthlyEquivalent, 0);
    const currentYearly = currentMonthly * 12;
    const coveredStageIds = stageCoverage.filter((stage) => stage.keepCount > 0 || stage.coveredBy.length > 0).map((stage) => stage.id);
    const upcomingRenewals = [...tools]
      .filter((tool) => tool.daysUntilRenewal >= 0 && tool.daysUntilRenewal <= HORIZON_DAYS)
      .sort((left, right) => left.daysUntilRenewal - right.daysUntilRenewal);

    const scenarioMaps = {
      lean: tools.filter((tool) => tool.recommendation === "keep"),
      core: tools.filter((tool) => tool.recommendation !== "cancel"),
      explore: tools,
    };

    const scenarios = SCENARIO_ORDER.map((id) => {
      let scenarioTools = scenarioMaps[id];
      if (!scenarioTools.length && tools.length) {
        scenarioTools = [tools[0]];
      }
      const covered = STAGES.filter((stage) => scenarioTools.some((tool) => tool.stages.includes(stage.id)));
      const uncovered = STAGES.filter((stage) => !scenarioTools.some((tool) => tool.stages.includes(stage.id)));
      const monthlyCost = scenarioTools.reduce((sum, tool) => sum + tool.monthlyEquivalent, 0);
      return {
        id,
        label: t[id],
        tools: scenarioTools,
        monthlyCost,
        yearlyCost: monthlyCost * 12,
        coveredStages: covered.map((stage) => stage[language]),
        uncoveredStages: uncovered.map((stage) => stage[language]),
        savingsVsCurrent: currentYearly - monthlyCost * 12,
      };
    });

    const recommendedScenario =
      scenarios.find((scenario) => scenario.id === "core" && scenario.uncoveredStages.length <= 1) ||
      scenarios.find((scenario) => scenario.id === "lean" && scenario.uncoveredStages.length === 0) ||
      scenarios[0];

    return {
      tools,
      overlapPairs,
      stageCoverage,
      spendByCategory,
      currentMonthly,
      currentYearly,
      coveredStageIds,
      upcomingRenewals,
      scenarios,
      recommendedScenario,
      highOverlapCount: tools.filter((tool) => tool.overlap >= 2).length,
      annualLeanSavings:
        currentYearly -
        (scenarios.find((scenario) => scenario.id === "lean")?.yearlyCost || currentYearly),
      totalMonthly: currentMonthly,
    };
  }, [language, state.tools, t]);

  const selectedScenario =
    derived.scenarios.find((scenario) => scenario.id === state.selectedScenario) ||
    derived.recommendedScenario;
  const memo = buildMemo(language, selectedScenario, derived);
  const compareSnapshot = state.snapshots.find((snapshot) => snapshot.id === state.compareSnapshotId);
  const compareRows = buildSnapshotsCompare(language, derived, compareSnapshot);

  function patchForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleStage(stageId) {
    setForm((current) => {
      const already = current.stages.includes(stageId);
      return {
        ...current,
        stages: already ? current.stages.filter((item) => item !== stageId) : [...current.stages, stageId],
      };
    });
  }

  function setMessage(value) {
    setNotice(value);
    window.clearTimeout(window.__aiStackResetBoardTimer);
    window.__aiStackResetBoardTimer = window.setTimeout(() => setNotice(""), 2400);
  }

  function handleSaveTool(event) {
    event.preventDefault();
    const normalized = normalizeTool({
      id: editingId || crypto.randomUUID(),
      ...form,
    });

    setState((current) => {
      const tools = editingId
        ? current.tools.map((tool) => (tool.id === editingId ? normalized : tool))
        : [...current.tools, normalized];
      return { ...current, tools };
    });

    setEditingId("");
    setForm(defaultForm);
  }

  function handleDeleteTool(id) {
    setState((current) => ({ ...current, tools: current.tools.filter((tool) => tool.id !== id) }));
    if (editingId === id) {
      setEditingId("");
      setForm(defaultForm);
    }
  }

  function handleEditTool(tool) {
    setEditingId(tool.id);
    setForm({
      name: tool.name,
      vendor: tool.vendor,
      category: tool.category,
      pricing: tool.pricing,
      cost: String(tool.cost),
      renewalDate: tool.renewalDate,
      lastUsed: tool.lastUsed,
      usage: String(tool.usage),
      uniqueValue: String(tool.uniqueValue),
      friction: String(tool.friction),
      teamCoverage: String(tool.teamCoverage),
      stages: [...tool.stages],
      notes: tool.notes,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function loadDemo() {
    setState((current) => ({ ...current, tools: demoTools.map(normalizeTool), selectedScenario: "core" }));
    setMessage(t.demoLoaded);
  }

  function clearWorkspace() {
    setState((current) => ({ ...current, tools: [], snapshots: [], compareSnapshotId: "", selectedScenario: "core" }));
    setEditingId("");
    setForm(defaultForm);
    setMessage(t.workspaceCleared);
  }

  function exportJson() {
    downloadJson("ai-stack-reset-board-day8.json", buildExportState(state));
    setMessage(t.exportSuccess);
  }

  async function copyMemo() {
    await navigator.clipboard.writeText(memo);
    setMessage(t.memoCopied);
  }

  function saveSnapshot() {
    const snapshot = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      label: `${selectedScenario.label} · ${new Date().toLocaleDateString(language === "zh" ? "zh-CN" : "en-US")}`,
      tools: derived.tools,
      totalMonthly: derived.totalMonthly,
      coveredStageIds: derived.coveredStageIds,
      upcomingRenewals: derived.upcomingRenewals,
    };

    setState((current) => ({
      ...current,
      snapshots: [snapshot, ...current.snapshots].slice(0, 8),
      compareSnapshotId: snapshot.id,
    }));
    setMessage(t.snapshotSaved);
  }

  function importJson(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setState({
          language: parsed.language || "zh",
          tools: Array.isArray(parsed.tools) ? parsed.tools.map(normalizeTool) : [],
          snapshots: Array.isArray(parsed.snapshots) ? parsed.snapshots : [],
          selectedScenario: parsed.selectedScenario || "core",
          compareSnapshotId: parsed.compareSnapshotId || "",
        });
        setMessage(copy[parsed.language || "zh"].importSuccess);
      } catch (_error) {
        setMessage(language === "zh" ? "导入失败，请检查 JSON。" : "Import failed. Please check the JSON file.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="subtitle">{t.subtitle}</p>
          <div className="hero-chips">
            <span>{t.chipOne}</span>
            <span>{t.chipTwo}</span>
            <span>{t.chipThree}</span>
          </div>
        </div>
        <div className="hero-actions">
          <button className="primary-button" id="load-demo" onClick={loadDemo} type="button">
            {t.loadDemo}
          </button>
          <label className="ghost-button file-button" htmlFor="import-json">
            {t.importJson}
          </label>
          <button className="ghost-button" id="export-json" onClick={exportJson} type="button">
            {t.exportJson}
          </button>
          <button className="ghost-button" id="save-snapshot" onClick={saveSnapshot} type="button">
            {t.saveSnapshot}
          </button>
          <button className="ghost-button danger" id="clear-workspace" onClick={clearWorkspace} type="button">
            {t.resetWorkspace}
          </button>
          <button
            className="lang-button"
            onClick={() =>
              setState((current) => ({
                ...current,
                language: current.language === "zh" ? "en" : "zh",
              }))
            }
            type="button"
          >
            {t.language}
          </button>
          <input id="import-json" accept="application/json" hidden onChange={importJson} type="file" />
        </div>
      </header>

      <section className="metrics-grid">
        <article className="metric-card">
          <span>{t.metricSpend}</span>
          <strong>{formatCurrency(derived.currentMonthly)}</strong>
        </article>
        <article className="metric-card">
          <span>{t.metricRenewals}</span>
          <strong>{derived.upcomingRenewals.length}</strong>
        </article>
        <article className="metric-card">
          <span>{t.metricOverlap}</span>
          <strong>{derived.highOverlapCount}</strong>
        </article>
        <article className="metric-card">
          <span>{t.metricSavings}</span>
          <strong>{formatCurrency(derived.annualLeanSavings)}</strong>
        </article>
      </section>

      {notice ? <div className="notice-banner">{notice}</div> : null}

      <main className="workspace-grid">
        <section className="main-column">
          <article className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-kicker">{t.step1}</p>
                <h2>{t.intakeTitle}</h2>
                <p>{t.intakeHint}</p>
              </div>
              <a className="inline-link" href="./docs/BEGINNER-GUIDE.md" target="_blank" rel="noreferrer">
                {t.beginnerGuide}
              </a>
            </div>
            <div className="intake-layout">
              <form className="tool-form" onSubmit={handleSaveTool}>
                <h3>{t.formTitle}</h3>
                <div className="form-grid">
                  <label>
                    <span>{t.toolName}</span>
                    <input id="tool-name" required value={form.name} onChange={(event) => patchForm("name", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.vendor}</span>
                    <input id="tool-vendor" required value={form.vendor} onChange={(event) => patchForm("vendor", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.category}</span>
                    <select id="tool-category" value={form.category} onChange={(event) => patchForm("category", event.target.value)}>
                      {CATEGORIES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item[language]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t.pricing}</span>
                    <select id="tool-pricing" value={form.pricing} onChange={(event) => patchForm("pricing", event.target.value)}>
                      {PRICING.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item[language]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t.cost}</span>
                    <input id="tool-cost" min="0" step="0.01" type="number" value={form.cost} onChange={(event) => patchForm("cost", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.renewalDate}</span>
                    <input id="tool-renewal" type="date" value={form.renewalDate} onChange={(event) => patchForm("renewalDate", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.lastUsed}</span>
                    <input id="tool-last-used" type="date" value={form.lastUsed} onChange={(event) => patchForm("lastUsed", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.usage}</span>
                    <select id="tool-usage" value={form.usage} onChange={(event) => patchForm("usage", event.target.value)}>
                      {USAGE.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item[language]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t.uniqueValue}</span>
                    <input id="tool-unique" min="1" max="5" step="1" type="number" value={form.uniqueValue} onChange={(event) => patchForm("uniqueValue", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.friction}</span>
                    <input id="tool-friction" min="1" max="5" step="1" type="number" value={form.friction} onChange={(event) => patchForm("friction", event.target.value)} />
                  </label>
                  <label>
                    <span>{t.teamCoverage}</span>
                    <input id="tool-team" min="1" max="5" step="1" type="number" value={form.teamCoverage} onChange={(event) => patchForm("teamCoverage", event.target.value)} />
                  </label>
                  <label className="full-width">
                    <span>{t.notes}</span>
                    <textarea id="tool-notes" rows="3" value={form.notes} onChange={(event) => patchForm("notes", event.target.value)} />
                  </label>
                </div>
                <div className="stage-picker">
                  <span>{t.stages}</span>
                  <div className="toggle-grid">
                    {STAGES.map((stage) => {
                      const active = form.stages.includes(stage.id);
                      return (
                        <button
                            className={`stage-toggle ${active ? "active" : ""}`}
                            data-stage={stage.id}
                            key={stage.id}
                            onClick={() => toggleStage(stage.id)}
                            type="button"
                        >
                          {stage[language]}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="form-actions">
                  <button className="primary-button" id="save-tool" type="submit">
                    {t.saveTool}
                  </button>
                </div>
              </form>

              <div className="inventory-panel">
                <h3>{t.inventoryTitle}</h3>
                <div className="scroll-stack">
                  {derived.tools.length ? (
                    derived.tools
                      .slice()
                      .sort((left, right) => right.health - left.health)
                      .map((tool) => (
                        <article className="tool-card" key={tool.id}>
                          <header>
                            <div>
                              <strong>{tool.name}</strong>
                              <p>{tool.vendor}</p>
                            </div>
                            <span className={`pill ${tool.recommendation}`}>{tool.recommendationLabel}</span>
                          </header>
                          <div className="tool-meta">
                            <span>{tool.categoryLabel}</span>
                            <span>{tool.pricingLabel}</span>
                            <span>
                              {t.monthlyEquivalent}: {formatCurrency(tool.monthlyEquivalent)}
                            </span>
                            <span>
                              {t.riskLabel}: {tool.health}
                            </span>
                          </div>
                          <div className="tag-row">
                            {tool.stageLabels.map((stage) => (
                              <span className="tag" key={`${tool.id}-${stage}`}>
                                {stage}
                              </span>
                            ))}
                            {tool.daysUntilRenewal <= HORIZON_DAYS ? (
                              <span className="tag warning">
                                {t.upcomingTag} · {tool.daysUntilRenewal}d
                              </span>
                            ) : null}
                          </div>
                          <p className="reason-text">
                            {tool.recommendation === "keep"
                              ? t.keepReason
                              : tool.recommendation === "watch"
                                ? t.watchReason
                                : t.cancelReason}
                          </p>
                          <footer>
                              <button className="mini-button" onClick={() => handleEditTool(tool)} type="button">
                              {t.editTool}
                              </button>
                            <button className="mini-button ghost" onClick={() => handleDeleteTool(tool.id)} type="button">
                              {t.deleteTool}
                            </button>
                          </footer>
                        </article>
                      ))
                  ) : (
                    <div className="empty-card">{t.emptyInventory}</div>
                  )}
                </div>
              </div>
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-kicker">{t.step2}</p>
                <h2>{t.coverageTitle}</h2>
                <p>{t.coverageHint}</p>
              </div>
            </div>

            <div className="coverage-layout">
              <section className="sub-panel">
                <h3>{t.stageCoverage}</h3>
                <div className="stage-grid">
                  {derived.stageCoverage.map((stage) => (
                    <article className={`stage-card ${stage.keepCount ? "healthy" : "weak"}`} key={stage.id}>
                      <header>
                        <strong>{stage[language]}</strong>
                        <span>{stage.coveredBy.length}</span>
                      </header>
                      <p>{stage.keepCount ? t.healthyStage : t.weakStage}</p>
                      <div className="tag-row">
                        {stage.coveredBy.slice(0, 4).map((tool) => (
                          <span className="tag" key={`${stage.id}-${tool.id}`}>
                            {tool.name}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="sub-panel">
                <h3>{t.overlapTitle}</h3>
                <div className="scroll-stack compact">
                  {derived.overlapPairs.length ? (
                    derived.overlapPairs
                      .slice()
                      .sort((left, right) => right.sharedCount - left.sharedCount)
                      .map((pair) => (
                        <article className="signal-card" key={pair.id}>
                          <strong>
                            {pair.left} × {pair.right}
                          </strong>
                          <p>
                            {pair.sharedCount} shared stages · {formatCurrency(pair.monthlyEquivalent)}
                          </p>
                        </article>
                      ))
                  ) : (
                    <div className="empty-card">{t.emptyOverlap}</div>
                  )}
                </div>
              </section>

              <section className="sub-panel">
                <h3>{t.spendByCategory}</h3>
                <div className="bar-list">
                  {derived.spendByCategory.map((item) => {
                    const max = Math.max(...derived.spendByCategory.map((entry) => entry.total), 1);
                    return (
                      <article className="bar-card" key={item.value}>
                        <header>
                          <strong>{item[language]}</strong>
                          <span>{formatCurrency(item.total)}</span>
                        </header>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${(item.total / max) * 100}%` }} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-kicker">{t.step3}</p>
                <h2>{t.scenarioTitle}</h2>
                <p>{t.scenarioHint}</p>
              </div>
            </div>

            <div className="scenario-grid">
              {derived.scenarios.map((scenario) => (
                    <article className={`scenario-card ${state.selectedScenario === scenario.id ? "selected" : ""}`} data-scenario={scenario.id} key={scenario.id}>
                  <header>
                    <div>
                      <strong>{scenario.label}</strong>
                      <p>
                        {derived.recommendedScenario.id === scenario.id ? t.scenarioRecommended : t.safeLabel}
                      </p>
                    </div>
                    <span className="pill neutral">{scenario.tools.length}</span>
                  </header>
                  <ul className="scenario-metrics">
                    <li>
                      <span>{t.monthlyCost}</span>
                      <strong>{formatCurrency(scenario.monthlyCost)}</strong>
                    </li>
                    <li>
                      <span>{t.yearlyCost}</span>
                      <strong>{formatCurrency(scenario.yearlyCost)}</strong>
                    </li>
                    <li>
                      <span>{t.savings}</span>
                      <strong>{formatCurrency(scenario.savingsVsCurrent)}</strong>
                    </li>
                  </ul>
                  <div className="stage-summary">
                    <p>{t.coveredStages}</p>
                    <div className="tag-row">
                      {scenario.coveredStages.map((item) => (
                        <span className="tag" key={`${scenario.id}-${item}`}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="stage-summary">
                    <p>{t.uncoveredStages}</p>
                    <div className="tag-row">
                      {scenario.uncoveredStages.length ? (
                        scenario.uncoveredStages.map((item) => (
                          <span className="tag warning" key={`${scenario.id}-${item}`}>
                            {item}
                          </span>
                        ))
                      ) : (
                        <span className="tag success">{t.safeLabel}</span>
                      )}
                    </div>
                  </div>
                    <button
                    data-scenario-button={scenario.id}
                    className="primary-button secondary"
                    onClick={() => setState((current) => ({ ...current, selectedScenario: scenario.id }))}
                    type="button"
                  >
                    {t.selectScenario}
                  </button>
                </article>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-kicker">{t.step4}</p>
                <h2>{t.renewalTitle}</h2>
                <p>{t.renewalHint}</p>
              </div>
              <button className="ghost-button" id="copy-memo" onClick={copyMemo} type="button">
                {t.copyMemo}
              </button>
            </div>

            <div className="renewal-layout">
              <section className="sub-panel">
                <h3>{t.renewalsSoon}</h3>
                <div className="scroll-stack compact">
                  {derived.upcomingRenewals.length ? (
                    derived.upcomingRenewals.map((tool) => (
                      <article className="renewal-card" key={tool.id}>
                        <header>
                          <strong>{tool.name}</strong>
                          <span className="pill warning">{tool.daysUntilRenewal}d</span>
                        </header>
                        <p>
                          {tool.recommendationLabel} · {formatCurrency(tool.monthlyEquivalent)} / mo
                        </p>
                        <p className="muted">
                          {language === "zh"
                            ? `下次续费：${tool.renewalDate}，建议在续费前重新确认是否继续保留。`
                            : `Renews on ${tool.renewalDate}. Reconfirm the decision before the charge hits.`}
                        </p>
                      </article>
                    ))
                  ) : (
                    <div className="empty-card">{t.emptyRenewal}</div>
                  )}
                </div>
              </section>

              <section className="sub-panel">
                <h3>{t.memoTitle}</h3>
                <pre className="memo-preview">{memo}</pre>
              </section>
            </div>
          </article>
        </section>

        <aside className="side-column">
          <section className="panel side-panel">
            <h3>{t.selectedScenario}</h3>
            <div className="selected-scenario">
              <strong>{selectedScenario.label}</strong>
              <p>
                {selectedScenario.tools.length} tools · {formatCurrency(selectedScenario.monthlyCost)} / mo
              </p>
            </div>
            <div className="scroll-stack compact">
              {selectedScenario.tools.map((tool) => (
                <article className="signal-card" key={`selected-${tool.id}`}>
                  <strong>{tool.name}</strong>
                  <p>{tool.recommendationLabel}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="panel side-panel">
            <h3>{t.historyTitle}</h3>
            <div className="scroll-stack compact">
              {state.snapshots.length ? (
                state.snapshots.map((snapshot) => (
                  <article className="snapshot-card" key={snapshot.id}>
                    <strong>{snapshot.label}</strong>
                    <p>{new Date(snapshot.createdAt).toLocaleString(language === "zh" ? "zh-CN" : "en-US")}</p>
                    <footer>
                      <button
                        className="mini-button"
                        onClick={() =>
                          setState((current) => ({
                            ...current,
                            compareSnapshotId: snapshot.id,
                          }))
                        }
                        type="button"
                      >
                        {t.loadSnapshot}
                      </button>
                      <button
                        className="mini-button ghost"
                        onClick={() =>
                          setState((current) => ({
                            ...current,
                            snapshots: current.snapshots.filter((item) => item.id !== snapshot.id),
                            compareSnapshotId:
                              current.compareSnapshotId === snapshot.id ? "" : current.compareSnapshotId,
                          }))
                        }
                        type="button"
                      >
                        {t.deleteSnapshot}
                      </button>
                    </footer>
                  </article>
                ))
              ) : (
                <div className="empty-card">{t.emptySnapshots}</div>
              )}
            </div>
          </section>

          <section className="panel side-panel">
            <h3>{t.compareTitle}</h3>
            <div className="scroll-stack compact">
              {compareRows ? (
                compareRows.map((row) => (
                  <article className="signal-card" key={row.label}>
                    <strong>{row.label}</strong>
                    <p>{row.value}</p>
                  </article>
                ))
              ) : (
                <div className="empty-card">{t.emptyCompare}</div>
              )}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
