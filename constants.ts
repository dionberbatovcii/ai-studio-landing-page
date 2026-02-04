import { 
  Bot, 
  Calendar, 
  MessageSquare, 
  Users, 
  BarChart3, 
  Layers, 
  Zap, 
  Cpu, 
  LayoutTemplate, 
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import type { Agent, Step, Feature, NavItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Agents', href: '#agents' },
  { label: 'System', href: '#system' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
];

export const AGENTS: Agent[] = [
  {
    title: 'AI Support Agent',
    description: 'Answers questions and handles conversations 24/7 with human-like understanding.',
    icon: MessageSquare,
  },
  {
    title: 'AI Receptionist',
    description: 'Greets visitors, qualifies intent, and routes them intelligently to the right destination.',
    icon: Bot,
  },
  {
    title: 'AI Booking Agent',
    description: 'Schedules calls, consultations, and appointments automatically directly into your calendar.',
    icon: Calendar,
  },
  {
    title: 'Lead Qualification',
    description: 'Filters serious prospects from tire-kickers and prioritizes high-value leads.',
    icon: Users,
  },
  {
    title: 'Follow-Up & CRM',
    description: 'Manages reminders, nurtures leads, and updates your CRM without manual data entry.',
    icon: BarChart3,
  },
];

export const PROCESS_STEPS: Step[] = [
  {
    number: '01',
    title: 'Analyze',
    description: 'We deep dive into your business model, goals, and operational bottlenecks.',
  },
  {
    number: '02',
    title: 'Build',
    description: 'We design and build your full-stack website ecosystem and configure AI infrastructure.',
  },
  {
    number: '03',
    title: 'Deploy',
    description: 'Launch of AI agents, automation workflows, and CRM integration.',
  },
  {
    number: '04',
    title: 'Evolve',
    description: 'Continuous management, optimization, and performance improvements.',
  },
];

export const FEATURES: Feature[] = [
  {
    title: 'Full-Stack Systems',
    description: 'Not just a website. A complete growth engine with backend automation.',
    icon: Layers,
  },
  {
    title: 'Custom Infrastructure',
    description: 'Zero templates. Tailored architecture designed for your specific needs.',
    icon: LayoutTemplate,
  },
  {
    title: 'Real Operations',
    description: 'AI designed to handle actual business tasks, not just answer generic FAQs.',
    icon: Cpu,
  },
  {
    title: 'Continuous Optimization',
    description: 'We monitor and improve your agents to increase conversion rates over time.',
    icon: TrendingUp,
  },
  {
    title: 'ROI Focused',
    description: 'Every feature is built with one goal: measuring and improving your bottom line.',
    icon: Zap,
  },
  {
    title: 'Scalable Security',
    description: 'Enterprise-grade security and data handling for peace of mind.',
    icon: ShieldCheck,
  },
];