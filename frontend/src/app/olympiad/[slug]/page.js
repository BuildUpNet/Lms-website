import { Suspense } from "react";
import OlympiadDetailClient from "./OlympiadDetailClient";
import { olympiadCategories } from "@/data/olympiads";

export const instant = false;

export function generateStaticParams() {
  return olympiadCategories.map((cat) => ({ slug: cat.id }));
}

async function OlympiadDetailWrapper({ params }) {
  const { slug } = await params;
  return <OlympiadDetailClient slug={slug} />;
}

export default function OlympiadDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fcfdff] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#C8102E] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <OlympiadDetailWrapper params={params} />
    </Suspense>
  );
}
