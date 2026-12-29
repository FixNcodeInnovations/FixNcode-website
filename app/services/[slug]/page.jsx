import { notFound } from "next/navigation";
import ServicePageLayout from "@/app/Components/ServicePageLayout";
import { servicePages } from "@/assets/servicePages";

export async function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return {};
  return {
    title: `${page.title} | FixNCode Innovations`,
    description: page.description,
    alternates: { canonical: "/services/" + slug },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) notFound();
  return <ServicePageLayout page={page} />;
}
