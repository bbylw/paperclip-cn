export type RoadmapStatus = 'done' | 'active' | 'planned';

export interface RoadmapItem {
  status: RoadmapStatus;
  label: string;
}

export const roadmap = [
  { status: 'done', label: '插件系统（例如新增知识库、自定义追踪、队列等）' },
  { status: 'done', label: '接入 OpenClaw / claw 风格的智能体员工' },
  { status: 'done', label: 'companies.sh——导入导出整个组织' },
  { status: 'done', label: '简易 AGENTS.md 配置' },
  { status: 'done', label: '技能管理器、技能工作室与技能商店' },
  { status: 'done', label: '定时例程' },
  { status: 'done', label: '更完善的预算' },
  { status: 'done', label: '智能体评审与审批' },
  { status: 'done', label: '多人类用户' },
  {
    status: 'done',
    label: '云端 / 沙箱智能体（e2b、Cloudflare、Daytona、Modal、Novita、自托管 Kubernetes）',
  },
  { status: 'done', label: '产物与工作成果' },
  { status: 'done', label: '深度规划（规划模式、带版本的计划、计划审批）' },
  { status: 'done', label: '强制结果（看门狗、恢复动作、复核关卡）' },
  { status: 'done', label: 'MCP 工具网关与应用（受治理的工具访问）' },
  { status: 'done', label: '带按智能体访问权限的密钥管理器' },
  { status: 'done', label: '活动日志与行为归因' },
  { status: 'done', label: '自愈运行与自动恢复' },
  { status: 'done', label: '智能体评估与反馈' },
  { status: 'done', label: '关联应用' },
  { status: 'done', label: '个人与共享的 AI 账户' },
  { status: 'done', label: '共享智能体使用个人 GitHub 身份' },
  { status: 'done', label: '技能版本历史与恢复' },
  { status: 'done', label: '文档评论与修订历史' },
  { status: 'done', label: '公司级搜索' },
  { status: 'done', label: '多模型与多运行时团队' },
  { status: 'done', label: '智能体聊天（含 CEO 聊天）' },
  { status: 'done', label: '私有任务与项目' },
  {
    status: 'done',
    label:
      '云端 / 沙箱智能体（e2b、Cloudflare、Daytona、Modal、Novita、boxd、exe.dev、自托管 Kubernetes）',
  },
  { status: 'active', label: '记忆 / 知识' },
  { status: 'active', label: '数据库与记录' },
  { status: 'active', label: '语音通话（Speko）' },
  { status: 'active', label: '云端部署' },
  { status: 'planned', label: 'MAXIMIZER 模式' },
  { status: 'planned', label: '工作队列' },
  { status: 'planned', label: '自组织' },
  { status: 'planned', label: '自动组织学习' },
  { status: 'planned', label: '桌面应用' },
  { status: 'planned', label: '自带工单系统（以 Asana / Linear / Jira 作为接入点）' },
] as const satisfies readonly RoadmapItem[];

/**
 * 状态元数据 —— 路线图呈现的唯一来源。
 * label 供筛选按钮与图例使用；chip / dot / text 为该状态的呈现类名。
 */
export const roadmapMeta = {
  done: {
    label: '已上线',
    chip: 'text-mint-300 ring-mint-500/30',
    dot: 'bg-mint-400',
    text: 'text-ink-300',
  },
  active: {
    label: '进行中',
    chip: 'text-brand-300 ring-brand-500/30',
    dot: 'bg-brand-400',
    text: 'text-ink-200',
  },
  planned: {
    label: '规划中',
    chip: 'text-ink-400 ring-ink-600/60',
    dot: 'bg-ink-500',
    text: 'text-ink-400',
  },
} as const satisfies Record<
  RoadmapStatus,
  { label: string; chip: string; dot: string; text: string }
>;
