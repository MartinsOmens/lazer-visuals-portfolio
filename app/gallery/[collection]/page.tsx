// import { notFound } from "next/navigation";
// import { collections } from "../_data/Collection";
// import CollectionDetail from "../_components/CollectionDetail";

// interface Props {
//   params: Promise<{
//     collection: string;
//   }>;
// }

// export function generateStaticParams() {
//   return collections.map(({ slug }) => ({ collection: slug }));
// }

// export default async function CollectionPage({ params }: Props) {
//   const { collection: slug } = await params;

//   const selectedCollection = collections.find((item) => item.slug === slug);

//   if (!selectedCollection) {
//     notFound();
//   }

//   return <CollectionDetail collection={selectedCollection} />;
// }

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collections } from "../_data/Collection";
import CollectionDetail from "../_components/CollectionDetail";

interface Props {
  params: Promise<{
    collection: string;
  }>;
}

// This component accesses the route params.
async function CollectionContent({ params }: Props) {
  const { collection: slug } = await params;

  const selectedCollection = collections.find((item) => item.slug === slug);

  if (!selectedCollection) {
    notFound();
  }

  return <CollectionDetail collection={selectedCollection} />;
}

// Loading fallback
function CollectionLoading() {
  return (
    <section className="min-h-screen bg-[#080A0D] px-6 py-32 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="mb-8 h-4 w-40 rounded bg-white/10" />

        <div className="mb-5 h-10 max-w-md rounded bg-white/10" />

        <div className="mb-12 h-4 max-w-xl rounded bg-white/10" />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="aspect-4/5 rounded bg-white/10" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CollectionPage({ params }: Props) {
  return (
    <Suspense fallback={<CollectionLoading />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}
