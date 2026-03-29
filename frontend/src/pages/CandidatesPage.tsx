import { candidates } from "@/lib/dummy-data";
import { MatchBadge } from "@/components/MatchBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { Search } from "lucide-react";
import { useState } from "react";

export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const filtered = candidates.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase()) ||
    c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="animate-reveal-up">
        <h1 className="text-2xl font-semibold leading-tight">Candidates</h1>
        <p className="text-muted-foreground text-sm mt-1">{candidates.length} total candidates</p>
      </div>

      {/* Search */}
      <div className="relative max-w-sm animate-reveal-up" style={{ animationDelay: "80ms" }}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by name, role, or skill…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-input bg-card pl-9 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
        />
      </div>

      {/* Candidate cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 stagger-children">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="rounded-xl bg-card border border-border/60 shadow-sm p-5 hover:shadow-md transition-shadow duration-200 animate-reveal-up"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold shrink-0">
                {c.initials}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-base leading-snug">{c.name}</h3>
                <p className="text-sm text-muted-foreground">{c.role} · {c.experience}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <MatchBadge score={c.matchScore} />
              <StatusBadge status={c.status} />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {c.skills.map((skill) => (
                <span key={skill} className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
              <span>{c.email}</span>
              <span>Applied {c.appliedDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
