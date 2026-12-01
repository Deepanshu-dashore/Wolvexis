import teamMembers from "@/lib/data/team-members.json"
import { SectionBadge } from "@/components/ui/section-badge"

interface TeamMember {
  id: string
  name: string
  designation: string
  category: string
  initials: string
}

const members: TeamMember[] = teamMembers

export function TeamMembersSection() {
  return (
    <section id="leadership" className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB] scroll-mt-20">
      <div className="site-container">
        <div className="max-w-2xl mb-14 space-y-4">
          <SectionBadge icon="users" label="Leadership & Team" tag="People Behind Wolvexis" variant="blue" size="sm" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
            The people driving our vision and execution.
          </h2>
          <p className="text-[#5A626A] text-base font-light leading-relaxed">
            A dedicated team of founders, technical architects, mentors, and operational leaders committed to building dependable software and empowering talent.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {members.map((member) => (
            <div
              key={member.id}
              className="group bg-[#F8FAFC] hover:bg-white border border-[#E2E6EB] hover:border-[#5227FF]/40 rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:shadow-md flex items-center gap-4"
            >
              {/* Clean Monogram Avatar */}
              <div className="w-12 h-12 rounded-xl bg-[#0B1F44] group-hover:bg-[#5227FF] text-white flex items-center justify-center font-heading font-bold text-sm tracking-wide shrink-0 transition-colors duration-200 shadow-2xs">
                {member.initials}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-[10.5px] font-mono uppercase tracking-widest text-[#64748B] truncate">
                  {member.category}
                </p>
                <h3 className="text-lg font-heading font-semibold text-[#17191B] truncate">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#5227FF] tracking-wide truncate">
                  {member.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamMembersSection
