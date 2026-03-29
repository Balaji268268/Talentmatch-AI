// Sample data for TalentOS AI recruitment platform

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  salary: string;
  posted: string;
  applicants: number;
  status: "Active" | "Paused" | "Closed";
}

export interface Candidate {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  skills: string[];
  matchScore: number;
  status: "New" | "Screening" | "Interview" | "Offer" | "Hired" | "Rejected";
  appliedDate: string;
  email: string;
}

export interface HiringStat {
  month: string;
  applications: number;
  interviews: number;
  hires: number;
}

export const jobs: Job[] = [
  { id: "j1", title: "Senior Frontend Engineer", department: "Engineering", location: "San Francisco, CA", type: "Full-time", salary: "$145k – $185k", posted: "2 days ago", applicants: 47, status: "Active" },
  { id: "j2", title: "Product Designer", department: "Design", location: "Remote", type: "Remote", salary: "$120k – $155k", posted: "5 days ago", applicants: 32, status: "Active" },
  { id: "j3", title: "Data Scientist", department: "Data", location: "New York, NY", type: "Full-time", salary: "$135k – $170k", posted: "1 week ago", applicants: 28, status: "Active" },
  { id: "j4", title: "DevOps Engineer", department: "Engineering", location: "Austin, TX", type: "Full-time", salary: "$130k – $165k", posted: "3 days ago", applicants: 19, status: "Paused" },
  { id: "j5", title: "Marketing Manager", department: "Marketing", location: "Chicago, IL", type: "Full-time", salary: "$95k – $125k", posted: "1 day ago", applicants: 54, status: "Active" },
  { id: "j6", title: "Backend Engineer", department: "Engineering", location: "Remote", type: "Remote", salary: "$140k – $175k", posted: "4 days ago", applicants: 63, status: "Active" },
];

export const candidates: Candidate[] = [
  { id: "c1", name: "Amara Okonkwo", initials: "AO", role: "Senior Frontend Engineer", experience: "7 years", skills: ["React", "TypeScript", "GraphQL", "Node.js"], matchScore: 94, status: "Interview", appliedDate: "Mar 18", email: "amara.o@email.com" },
  { id: "c2", name: "Liam Chen", initials: "LC", role: "Full Stack Developer", experience: "5 years", skills: ["Python", "React", "PostgreSQL", "AWS"], matchScore: 88, status: "Screening", appliedDate: "Mar 17", email: "liam.chen@email.com" },
  { id: "c3", name: "Sofia Reyes", initials: "SR", role: "Product Designer", experience: "6 years", skills: ["Figma", "User Research", "Design Systems", "Prototyping"], matchScore: 91, status: "Offer", appliedDate: "Mar 14", email: "sofia.r@email.com" },
  { id: "c4", name: "Marcus Williams", initials: "MW", role: "Data Scientist", experience: "4 years", skills: ["Python", "TensorFlow", "SQL", "Tableau"], matchScore: 82, status: "New", appliedDate: "Mar 20", email: "m.williams@email.com" },
  { id: "c5", name: "Priya Sharma", initials: "PS", role: "DevOps Engineer", experience: "8 years", skills: ["Kubernetes", "Terraform", "CI/CD", "AWS"], matchScore: 96, status: "Hired", appliedDate: "Mar 10", email: "priya.s@email.com" },
  { id: "c6", name: "Jonas Eriksson", initials: "JE", role: "Backend Engineer", experience: "6 years", skills: ["Go", "PostgreSQL", "gRPC", "Docker"], matchScore: 79, status: "Screening", appliedDate: "Mar 19", email: "jonas.e@email.com" },
  { id: "c7", name: "Elena Popescu", initials: "EP", role: "Marketing Manager", experience: "5 years", skills: ["SEO", "Content Strategy", "Analytics", "Campaigns"], matchScore: 85, status: "Interview", appliedDate: "Mar 16", email: "elena.p@email.com" },
  { id: "c8", name: "Kenji Nakamura", initials: "KN", role: "Frontend Developer", experience: "3 years", skills: ["React", "Vue", "CSS", "JavaScript"], matchScore: 73, status: "New", appliedDate: "Mar 21", email: "kenji.n@email.com" },
];

export const hiringStats: HiringStat[] = [
  { month: "Oct", applications: 142, interviews: 38, hires: 8 },
  { month: "Nov", applications: 168, interviews: 45, hires: 11 },
  { month: "Dec", applications: 119, interviews: 29, hires: 6 },
  { month: "Jan", applications: 203, interviews: 52, hires: 14 },
  { month: "Feb", applications: 187, interviews: 48, hires: 12 },
  { month: "Mar", applications: 224, interviews: 61, hires: 16 },
];

export const dashboardStats = {
  totalCandidates: 1247,
  activeJobs: 23,
  interviewsThisWeek: 18,
  hireRate: 12.4,
  avgTimeToHire: 21,
  shortlisted: 89,
};

export const departmentBreakdown = [
  { name: "Engineering", value: 42, color: "hsl(243, 75%, 59%)" },
  { name: "Design", value: 18, color: "hsl(160, 84%, 39%)" },
  { name: "Marketing", value: 15, color: "hsl(38, 92%, 50%)" },
  { name: "Data", value: 14, color: "hsl(210, 100%, 52%)" },
  { name: "Other", value: 11, color: "hsl(220, 9%, 46%)" },
];

export const recentActivity = [
  { id: "a1", text: "Amara Okonkwo moved to Interview stage", time: "2 hours ago", type: "interview" as const },
  { id: "a2", text: "New application for Senior Frontend Engineer", time: "3 hours ago", type: "application" as const },
  { id: "a3", text: "Sofia Reyes received an offer", time: "5 hours ago", type: "offer" as const },
  { id: "a4", text: "Priya Sharma was hired as DevOps Engineer", time: "1 day ago", type: "hire" as const },
  { id: "a5", text: "Backend Engineer posting went live", time: "1 day ago", type: "posting" as const },
];
