import { Metadata } from "next";
import IndustriesContent from "@/app/industries/industries-content";

export const metadata: Metadata = {
  title: "Industries We Serve - Zero Headache",
  description:
    "See how Zero Headache transforms customer experience and operations across various industries.",
};

export default function IndustriesPage() {
  return <IndustriesContent />;
}
