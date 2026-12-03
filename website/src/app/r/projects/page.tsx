import { redirect } from "next/navigation";

// Short link DM'd to people who comment PROJECTS on the "50 projects that get you shortlisted" series.
export default function ProjectsShortLink() {
  redirect("/notes/dev/projects-01_projects_shortlist");
}
