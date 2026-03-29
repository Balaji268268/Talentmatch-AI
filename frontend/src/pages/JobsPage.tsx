import { Job, jobs as initialJobs } from "@/lib/dummy-data";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { MapPin, Clock, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";


export default function JobsPage() {
  const [open, setOpen] = useState(false);
  const [jobList, setJobList] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    salary: "",
    type: "Full-time",
    description: ""
  });

  const fetchJobs = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/jobs");
      if (response.ok) {
        const data = await response.json();
        const mappedJobs = data.map((j: any) => ({
           id: j._id,
           title: j.title,
           department: j.department,
           location: j.location,
           type: j.type,
           salary: j.salary,
           applicants: j.applicants,
           status: j.status,
           posted: "Just now" // Simplified for now
        }));
        setJobList([...mappedJobs, ...initialJobs]); // Mix with dummy data for variety
      } else {
        setJobList(initialJobs);
      }
    } catch (error) {
      console.error("Fetch jobs failed", error);
      setJobList(initialJobs);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          company: "TalentMatch AI" // Hardcoded for now
        }),
      });

      if (response.ok) {
        toast.success("Job posting submitted successfully!");
        setOpen(false);
        fetchJobs(); // Refresh the list
        
        // Log to history
        await fetch("http://localhost:5000/api/users/history", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "Job Posting",
            details: `New job posted: ${formData.title} in ${formData.department}`
          }),
        });

        setFormData({ title: "", department: "", location: "", salary: "", type: "Full-time", description: "" });
      } else {
        toast.error("Failed to post job");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between animate-reveal-up">
        <div>
          <h1 className="text-2xl font-semibold leading-tight">Jobs</h1>
          <p className="text-muted-foreground text-sm mt-1">{jobList.length} open positions</p>

        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Post New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Post New Job</DialogTitle>
              <DialogDescription>
                Fill in the details below to post a new job opening.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="title">Job Title</Label>
                <Input 
                  type="text" 
                  id="title" 
                  placeholder="e.g. Senior Frontend Engineer" 
                  required 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="department">Department</Label>
                <Input 
                  type="text" 
                  id="department" 
                  placeholder="e.g. Engineering" 
                  required 
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="location">Location</Label>
                <Input 
                  type="text" 
                  id="location" 
                  placeholder="e.g. Remote or City, ST" 
                  required 
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="type">Job Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => setFormData({...formData, type: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="salary">Salary Range</Label>

                <Input 
                  type="text" 
                  id="salary" 
                  placeholder="e.g. $120k - $150k" 
                  required 
                  value={formData.salary}
                  onChange={(e) => setFormData({...formData, salary: e.target.value})}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="description">Job Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe the role and requirements..." 
                  className="min-h-[100px]" 
                  required 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Post Job</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 stagger-children">
        {jobList.map((job) => (

          <div
            key={job.id}
            className="rounded-xl bg-card border border-border/60 shadow-sm p-5 hover:shadow-md transition-shadow duration-200 cursor-pointer animate-reveal-up"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-base leading-snug">{job.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{job.department}</p>
              </div>
              <StatusBadge status={job.status} />
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> {job.location}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" /> {job.type} · {job.posted}
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5" /> {job.applicants} applicants
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/50">
              <span className="text-sm font-medium">{job.salary}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
