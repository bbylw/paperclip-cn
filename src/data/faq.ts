export interface FaqItem {
  question: string;
  /** 单段回答，或拆成多点列表（长答案用列表，避免 120 字一整段） */
  answer: string | readonly string[];
}

export const faqs = [
  {
    question: '典型的部署形态是怎样的？',
    answer: [
      '本地：单个 Node.js 进程管理内置的 Postgres 与本地文件存储。',
      '生产：把数据库指向你自己的 Postgres，按需自行部署。配置好项目、智能体与目标，其余的交给智能体。',
      '远程访问：使用认证模式配合 Tailscale 之类的私有网络绑定，或用 Docker 部署持久化服务端。',
    ],
  },
  {
    question: '我能运营多家公司吗？',
    answer: '可以。一次部署即可运行数量不限的公司，且数据完全隔离。',
  },
  {
    question: 'Paperclip 与 OpenClaw、Claude Code 这类智能体有何不同？',
    answer:
      'Paperclip 是在「使用」那些智能体。它把它们编排成一家公司——有组织架构图、预算、目标、治理与问责机制。',
  },
  {
    question: '为什么要用 Paperclip，而不是直接把 OpenClaw 接上 Asana 或 Trello？',
    answer:
      '智能体编排在协调「谁签出了工作」「如何维持会话」「监控成本」「建立治理」这些事上有不少门道——这些 Paperclip 都替你做好了。（自带工单系统已在路线图中）',
  },
  {
    question: '智能体会持续运行吗？',
    answer:
      '智能体为指派的工作与后续消息而唤醒。可选的定时心跳可让它们周期性检查工作；例程按自身日程创建周期性任务。你也可以连接外部运行的智能体，如 OpenClaw。仅 @ 提及并不会指派工作或唤醒另一个智能体。',
  },
] as const satisfies readonly FaqItem[];
