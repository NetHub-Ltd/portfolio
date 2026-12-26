import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";
import { getProject } from "@/lib/site-content";

const project = getProject("netpay")!;

export const metadata: Metadata = {
  title: `NetPay — ${project.category} Case Study`,
  description:
    "How NetPay approaches payment integration friction: M-Pesa Daraja direction, BFF and credential boundaries, NetHub/Tawala entitlements and the skills involved.",
  alternates: { canonical: "/work/netpay/" },
  openGraph: {
    title: `NetPay — ${project.category} Case Study`,
    description:
      "Payment integration platform in development through NetHub: the problem, constraints, engineering decisions and skills demonstrated.",
    url: "/work/netpay/",
    type: "article",
  },
};

export default function NetPayPage() {
  return <CaseStudy project={project} />;
}
