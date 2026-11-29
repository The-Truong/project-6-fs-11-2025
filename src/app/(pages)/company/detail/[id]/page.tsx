import { Suspense } from "react";
import { Detail } from "./Detail";

async function CompanyDetailContent ({ params } : { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detail id={id} />;
}

export default function Page({ params } : { params: Promise<{ id: string }> }) {
  return (
    <>
      <Suspense>
        <CompanyDetailContent params={params} />
      </Suspense>
    </>
  )
}