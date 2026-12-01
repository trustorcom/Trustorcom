import type { Metadata } from "next";
import CareersContent from "./careers-content";

export const metadata: Metadata = {
  title: "Careers | Trustorcom",
  description: "Explore open roles and build thoughtful game experiences with Trustorcom.",
};

export default function CareersPage() {
  return <CareersContent />;
}
