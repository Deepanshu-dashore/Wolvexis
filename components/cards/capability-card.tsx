import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ServiceItem } from "@/lib/data/site-content"

interface CapabilityCardProps {
  service: ServiceItem
  priority?: boolean
}

export function CapabilityCard({ service }: CapabilityCardProps) {
  return (
    <div className="group flex flex-col h-full bg-white border border-[#E2E6EB] overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[#0B1F44]/40">
      {/* Photographic Header */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#F5F7FA]">
        <Image
          src={service.image}
          alt={`${service.title} capability at Wolvexis Technologies`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content Panel */}
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between bg-white relative">
        <div className="space-y-3">
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#17191B] group-hover:text-[#0B1F44] transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-sm text-[#5A626A] leading-relaxed line-clamp-3">
            {service.description}
          </p>
        </div>

        <div className="pt-6 border-t border-[#E2E6EB] mt-6 flex items-center justify-between">
          <Link
            href={service.href}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B1F44] group-hover:text-[#2563EB] transition-colors"
          >
            <span>Learn More</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
