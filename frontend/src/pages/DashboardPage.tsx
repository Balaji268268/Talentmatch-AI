import { Users, Briefcase, CalendarCheck, TrendingUp, Clock, UserCheck } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { dashboardStats as initialStats, hiringStats, recentActivity as initialActivity, candidates } from "@/lib/dummy-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MatchBadge } from "@/components/MatchBadge";
import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";


export default function DashboardPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [stats, setStats] = useState(initialStats);
  const topCandidates = [...candidates].sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);

  const fetchDashboardData = async () => {
    try {
      // Fetch History
      const historyRes = await fetch("http://localhost:5000/api/users/history");
      if (historyRes.ok) {
        const historyData = await historyRes.json();
        const mappedHistory = historyData.slice(0, 10).map((h: any, idx: number) => ({
          id: `h-${idx}`,
          text: h.details,
          time: formatDistanceToNow(new Date(h.timestamp)) + " ago",
          type: "application" // default type
        }));
        setHistory([...mappedHistory, ...initialActivity]);
      } else {
        setHistory(initialActivity);
      }

      // Fetch Stats (Active Jobs)
      const jobsRes = await fetch("http://localhost:5000/api/jobs");
      if (jobsRes.ok) {
        const jobsData = await jobsRes.json();
        setStats(prev => ({ ...prev, activeJobs: jobsData.length }));
      }
    } catch (error) {
      console.error("Dashboard fetch failed", error);
      setHistory(initialActivity);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);


  return (
    <div className="space-y-8 max-w-[1400px]">
      {/* Page header */}
      <div className="animate-reveal-up">
        <h1 className="text-2xl font-semibold leading-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome back. Here's your hiring overview.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
        <StatCard title="Total Candidates" value={stats.totalCandidates.toLocaleString()} icon={Users} trend={{ value: "12% this month", positive: true }} className="animate-reveal-up" />
        <StatCard title="Active Jobs" value={stats.activeJobs} icon={Briefcase} className="animate-reveal-up" />
        <StatCard title="Interviews" value={stats.interviewsThisWeek} subtitle="This week" icon={CalendarCheck} trend={{ value: "3 more than last week", positive: true }} className="animate-reveal-up" />
        <StatCard title="Hire Rate" value={`${stats.hireRate}%`} icon={TrendingUp} className="animate-reveal-up" />
        <StatCard title="Avg. Time to Hire" value={`${stats.avgTimeToHire}d`} icon={Clock} trend={{ value: "2 days faster", positive: true }} className="animate-reveal-up" />
        <StatCard title="Shortlisted" value={stats.shortlisted} icon={UserCheck} className="animate-reveal-up" />
      </div>


      {/* Charts & activity row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hiring funnel chart */}
        <div className="lg:col-span-2 rounded-xl bg-card border border-border/60 shadow-sm p-5 animate-reveal-up" style={{ animationDelay: "200ms" }}>
          <h2 className="text-base font-semibold mb-4">Hiring Funnel</h2>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringStats} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "13px",
                  }}
                />
                <Bar dataKey="applications" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interviews" fill="hsl(var(--info))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hires" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-5 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Applications</div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="h-2.5 w-2.5 rounded-sm bg-info" /> Interviews</div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="h-2.5 w-2.5 rounded-sm bg-success" /> Hires</div>
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl bg-card border border-border/60 shadow-sm p-5 animate-reveal-up" style={{ animationDelay: "300ms" }}>
          <h2 className="text-base font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.id} className="flex gap-3 items-start">

                <div className="mt-1 h-2 w-2 rounded-full shrink-0 bg-primary" />
                <div>
                  <p className="text-sm leading-snug">{item.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top candidates */}
      <div className="rounded-xl bg-card border border-border/60 shadow-sm p-5 animate-reveal-up" style={{ animationDelay: "400ms" }}>
        <h2 className="text-base font-semibold mb-4">Top Candidates</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="pb-2 font-medium">Candidate</th>
                <th className="pb-2 font-medium">Role</th>
                <th className="pb-2 font-medium">Match</th>
                <th className="pb-2 font-medium">Status</th>
                <th className="pb-2 font-medium">Applied</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {topCandidates.map((c) => (
                <tr key={c.id} className="hover:bg-muted/40 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        {c.initials}
                      </div>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-muted-foreground">{c.role}</td>
                  <td className="py-3"><MatchBadge score={c.matchScore} /></td>
                  <td className="py-3"><StatusBadge status={c.status} /></td>
                  <td className="py-3 text-muted-foreground">{c.appliedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
