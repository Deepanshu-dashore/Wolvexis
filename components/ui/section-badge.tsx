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

export type BadgeVariant = "violet" | "blue" | "pink" | "gold" | "dark" | "neutral"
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
}

const variantStyles: Record<BadgeVariant, {
  container: string
  iconColor: string
  labelColor: string
  tagColor: string
  dividerColor: string
}> = {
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
}: SectionBadgeProps) {
  const styles = variantStyles[variant] || variantStyles.violet

  const sizeClasses = size === "sm"
    ? "px-2.5 py-1 text-[10.5px] gap-1.5 rounded-md"
    : "px-3.5 py-1.5 text-[11px] sm:text-xs gap-2 rounded-lg"

  const iconSizes = size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"

  // Resolve Icon Component safely
  const IconComponent: LucideIcon | null =
    typeof icon === "string" ? ICON_MAP[icon] || Sparkles : icon

  return (
    <div
      className={`inline-flex items-center font-mono uppercase tracking-wider font-semibold border backdrop-blur-xs transition-all duration-200 select-none ${sizeClasses} ${styles.container} ${className}`}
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
