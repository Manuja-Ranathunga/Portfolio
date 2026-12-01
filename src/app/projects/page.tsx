import type { Metadata } from "next";
import { PageHeader } from "@/components/layout";
import { ProjectExplorer } from "@/components/project-explorer";
import { collectTags, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Things Manuja Ranathunga has built: coursework, research and side projects across backends, distributed systems, data and machine learning.",
};

export default function ProjectsPage() {
  const projects = getProjects();
  const tags = collectTags(projects);

  return (
    <>
      <PageHeader kicker="Projects" title="Things I’ve built">
        <p>
          Coursework, research and side projects, from web backends and distributed systems to
          data pipelines and machine learning. Ongoing work comes first, then newest.
        </p>
      </PageHeader>

      {projects.length > 0 ? (
        <ProjectExplorer projects={projects} tags={tags} />
      ) : (
        <p className="border-t border-rule py-14 text-muted">
          No projects yet. Add an .mdx file to content/projects to list one here.
        </p>
      )}
    </>
  );
}
