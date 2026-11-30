import React from "react"
import {
  LucideIcon,
  Sparkles,
  Compass,
  Layers,
  Cpu,
  Code2,
  ShieldCheck,
  Terminal,
  Users2,
  Workflow,
  Briefcase,
} from "lucide-react"

export type BadgeVariant =
  | "violet"
  | "blue"
  | "pink"
  | "gold"
  | "dark"
  | "neutral"
  | "tech-glow"
  | "glow-pill-light"
export type BadgeSize = "sm" | "md"
export type BadgeIconName =
  | "sparkles"
  | "compass"
  | "layers"
  | "cpu"
  | "code"
  | "shield"
  | "terminal"
  | "users"
  | "workflow"
  | "briefcase"

const ICON_MAP: Record<BadgeIconName, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  layers: Layers,
  cpu: Cpu,
  code: Code2,
  shield: ShieldCheck,
  terminal: Terminal,
  users: Users2,
  workflow: Workflow,
  briefcase: Briefcase,
}

export interface SectionBadgeProps {
  label: string
  tag?: string
  icon?: LucideIcon | BadgeIconName
  variant?: BadgeVariant
  size?: BadgeSize
  className?: string
  pill?: boolean
  uppercase?: boolean
}

const variantStyles: Record<BadgeVariant, {
  container: string
  iconColor: string
  labelColor: string
  tagColor: string
  dividerColor: string
  defaultPill?: boolean
  defaultUppercase?: boolean
}> = {
  "tech-glow": {
    container: "bg-[#0A071B]/95 border-[#8B5CF6]/45 shadow-[0_0_22px_-3px_rgba(139,92,246,0.35),inset_0_1px_1px_rgba(255,255,255,0.12)] hover:border-[#C084FC]/70 hover:shadow-[0_0_26px_-2px_rgba(168,85,247,0.5)]",
    iconColor: "text-[#818CF8] drop-shadow-[0_0_8px_rgba(129,140,248,0.6)]",
    labelColor: "bg-gradient-to-r from-[#818CF8] via-[#C084FC] to-[#F472B6] bg-clip-text text-transparent font-medium tracking-normal",
    tagColor: "text-[#F472B6] font-semibold",
    dividerColor: "text-[#C084FC]/50",
    defaultPill: true,
    defaultUppercase: false,
  },
  "glow-pill-light": {
    container: "bg-white/95 border-[#C084FC]/40 shadow-[0_4px_18px_-2px_rgba(168,85,247,0.18)] hover:border-[#8B5CF6]/70",
    iconColor: "text-[#6366F1]",
    labelColor: "bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent font-semibold tracking-normal",
    tagColor: "text-[#DB2777] font-bold",
    dividerColor: "text-[#7C3AED]/40",
    defaultPill: true,
    defaultUppercase: false,
  },
  violet: {
    container: "bg-[#5227FF]/[0.08] border-[#5227FF]/25 shadow-2xs hover:border-[#5227FF]/40",
    iconColor: "text-[#5227FF]",
    labelColor: "text-[#0A0D14]",
    tagColor: "text-[#5227FF] font-bold",
    dividerColor: "text-[#5227FF]/30",
  },
  blue: {
    container: "bg-[#2563EB]/[0.08] border-[#2563EB]/25 shadow-2xs hover:border-[#2563EB]/40",
    iconColor: "text-[#2563EB]",
    labelColor: "text-[#0A0D14]",
    tagColor: "text-[#2563EB] font-bold",
    dividerColor: "text-[#2563EB]/30",
  },
  pink: {
    container: "bg-[#FF9FFC]/[0.25] border-[#FF9FFC]/40 shadow-2xs hover:border-[#DB2777]/40",
    iconColor: "text-[#DB2777]",
    labelColor: "text-[#0A0D14]",
    tagColor: "text-[#BE185D] font-bold",
    dividerColor: "text-[#DB2777]/30",
  },
  gold: {
    container: "bg-[#D4AF6A]/[0.12] border-[#D4AF6A]/30 shadow-2xs hover:border-[#D4AF6A]/50",
    iconColor: "text-[#B45309]",
    labelColor: "text-[#0A0D14]",
    tagColor: "text-[#B45309] font-bold",
    dividerColor: "text-[#D4AF6A]/40",
  },
  dark: {
    container: "bg-white/[0.08] border-white/20 text-white backdrop-blur-md shadow-2xs hover:border-white/35",
    iconColor: "text-[#D4AF6A]",
    labelColor: "text-white/90",
    tagColor: "text-[#93C5FD] font-bold",
    dividerColor: "text-white/25",
  },
  neutral: {
    container: "bg-[#F8FAFC] border-[#E2E8F0] shadow-2xs hover:border-[#CBD5E1]",
    iconColor: "text-[#64748B]",
    labelColor: "text-[#1E293B]",
    tagColor: "text-[#0F172A] font-bold",
    dividerColor: "text-[#CBD5E1]",
  },
}

export function SectionBadge({
  label,
  tag,
  icon = "sparkles",
  variant = "violet",
  size = "md",
  className = "",
  pill,
  uppercase,
}: SectionBadgeProps) {
  const styles = variantStyles[variant] || variantStyles.violet

  const isPill = pill ?? styles.defaultPill ?? false
  const isUppercase = uppercase ?? styles.defaultUppercase ?? true

  const roundedClass = isPill
    ? "rounded-full px-3.5 sm:px-4"
    : size === "sm"
      ? "rounded-md px-2.5"
      : "rounded-lg px-3.5"

  const sizeClasses = size === "sm"
    ? `py-1 text-[10.5px] sm:text-[11px] gap-2 ${roundedClass}`
    : `py-1.5 text-[11px] sm:text-xs gap-2.5 ${roundedClass}`

  const iconSizes = size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"

  // Resolve Icon Component safely
  const IconComponent: LucideIcon | null =
    typeof icon === "string" ? ICON_MAP[icon] || Sparkles : icon

  return (
    <div
      className={`inline-flex items-center max-w-full flex-wrap justify-center font-sans tracking-wide border backdrop-blur-md transition-all duration-300 select-none ${
        isUppercase ? "font-mono uppercase tracking-wider" : "font-medium"
      } ${sizeClasses} ${styles.container} ${className}`}
    >
      {IconComponent && <IconComponent className={`${iconSizes} ${styles.iconColor} shrink-0`} />}
      <span className={styles.labelColor}>{label}</span>
      {tag && (
        <>
          <span className={`${styles.dividerColor} mx-0.5`}>•</span>
          <span className={styles.tagColor}>{tag}</span>
        </>
      )}
    </div>
  )
}

export default SectionBadge
