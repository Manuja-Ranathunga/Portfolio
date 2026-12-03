import type { Metadata } from "next";
import { PageHeader } from "@/components/layout";
import { ProjectExplorer } from "@/components/project-explorer";
import { collectTags, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Manuja Ranathunga: coursework, research and side projects across backends, distributed systems, data and machine learning.",
};

export default function ProjectsPage() {
  const projects = getProjects();
  const tags = collectTags(projects);

  return (
    <>
      <PageHeader title="Projects">
        <p>
          Coursework, research and side projects, from web backends and distributed systems to
          data pipelines and machine learning.
        </p>
      </PageHeader>

      {projects.length > 0 ? (
        <ProjectExplorer projects={projects} tags={tags} />
      ) : (
        <p className="card border-dashed p-10 text-center text-muted">
          No projects yet. Add an .mdx file to content/projects to list one here.
        </p>
      )}
    </>
  );
}
