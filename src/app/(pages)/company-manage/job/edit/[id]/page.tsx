import Link from "next/link";
import { JobEditForm } from "./JobEditForm";
import { Suspense } from "react";

// Component con nội bộ để nhận và xử lý params bất đồng bộ an toàn
async function EditFormWrapper({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <JobEditForm id={id} />;
}

export default function Page ({
  params,
} : {
  params: Promise<{ id: string}>
}) {
  return (
    <>
      {/* chỉnh sửa công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex items-center justify-between flex-wrap gap-y-[20px] mb-[20px]">
              <h1 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000]">
                Chỉnh sửa công việc
              </h1>
              <Link
                href="/company-manage/job/list"
                className="font-[400] text-[14px] text-[#0088FF] underline"
              >
                Quay lại danh sách
              </Link>
            </div>
            
            <Suspense fallback={null}>
              <EditFormWrapper params={params} />
            </Suspense>
          </div>
        </div>
      </div>
      {/* hết chỉnh sửa công việc */}
    </>
  )
}