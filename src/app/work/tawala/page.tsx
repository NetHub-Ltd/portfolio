import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";
import { getProject } from "@/lib/site-content";

const project = getProject("tawala")!;

export const metadata: Metadata = {
  title: `Tawala — ${project.category} Case Study`,
  description:
    "Tawala business management platform in development: workflow modelling, core/module separation, tenant isolation, RBAC and identity boundaries.",
  alternates: { canonical: "/work/tawala/" },
  openGraph: {
    title: `Tawala — ${project.category} Case Study`,
    description:
      "Business management software in development through NetHub: the problem, architecture direction, skills and current status.",
    url: "/work/tawala/",
    type: "article",
  },
};

export default function TawalaPage() {
  return <CaseStudy project={project} />;
}
