import { Suspense } from "react";
import { Detail } from "./Detail";

async function JobDetailContent({ params } : { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detail id={id} />;
}

export default async function Page({ params } : { params: Promise<{ id: string }> }) {
  return (
    <>
      {/* chi tiết công việc */}
      <Suspense>
        <JobDetailContent params={params} />
      </Suspense>
      {/* hết chi tiết công việc */}
    </>
  )
}