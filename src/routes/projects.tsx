import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/projects";

export const Route = createFileRoute("/projects")({
  head: ({ match }) => ({
    meta: [
      {
        title:
          match.context.locale === "cs"
            ? "Projekty - Jakub Hašek"
            : "Projects - Jakub Hašek",
      },
      {
        name: "description",
        content:
          match.context.locale === "cs"
            ? "Na čem pracuji: vývoj webových aplikací v AKIP Solutions, LifeOS pro přehled o financích a Audio Router pro míchání zvuku na Macu."
            : "Jakub Hašek’s full-stack work with AKIP Solutions, plus two solo projects: LifeOS for personal finance and Audio Router for mixing sound on a Mac.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main>
      <Projects />
    </main>
  );
}
