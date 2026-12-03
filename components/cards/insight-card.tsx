import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { InsightItem } from "@/lib/data/site-content"

interface InsightCardProps {
  insight: InsightItem
}

export function InsightCard({ insight }: InsightCardProps) {
  return (
    <article className="group bg-white border border-[#E2E6EB] overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:border-[#0B1F44]/40">
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#F5F7FA]">
        <Image
          src={insight.image}
          alt={`${insight.title} — Wolvexis Technologies engineering insight`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-[#0B1F44]/90 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1">
          {insight.category}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#5A626A]">
            <span>{insight.publishedDate}</span>
            <span className="hidden sm:inline">•</span>
            <span>{insight.readTime}</span>
          </div>

          <h3 className="text-xl font-bold font-heading text-[#17191B] group-hover:text-[#0B1F44] transition-colors line-clamp-2">
            {insight.title}
          </h3>

          <p className="text-sm text-[#5A626A] line-clamp-3 leading-relaxed">
            {insight.summary}
          </p>
        </div>

        <div className="pt-5 border-t border-[#E2E6EB] mt-5">
          <Link
            href={insight.href}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B1F44] group-hover:text-[#2563EB] transition-colors"
          >
            <span>Read Perspective</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
