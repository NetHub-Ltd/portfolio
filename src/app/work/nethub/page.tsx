import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";
import { getProject } from "@/lib/site-content";

const project = getProject("nethub")!;

export const metadata: Metadata = {
  title: `NetHub Website — ${project.category} Case Study`,
  description:
    "The NetHub company website at nethub.co.ke: information architecture, responsive presentation, accessibility, SEO fundamentals and deployment considerations.",
  alternates: { canonical: "/work/nethub/" },
  openGraph: {
    title: `NetHub Website — ${project.category} Case Study`,
    description:
      "Public digital presence of NetHub, founded by Davie Karanja: messaging, structure, accessibility, SEO and contact paths.",
    url: "/work/nethub/",
    type: "article",
  },
};

export default function NetHubWebsitePage() {
  return <CaseStudy project={project} />;
}
