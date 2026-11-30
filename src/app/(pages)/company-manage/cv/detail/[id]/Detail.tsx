"use client"
import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const Detail = (props: {
  id: string
}) => {
  const { id } = props;
  const [cvDetail, setCvDetail] = useState<any>(null);
  const [jobDetail, setJobDetail] = useState<any>(null);
  
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/detail/${id}`, {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setCvDetail(data.cvDetail);
          setJobDetail(data.jobDetail);
        }
      })
  },[id])

  const position = positionList.find(i => i.value == jobDetail?.position);
  const workingForm = workingFormList.find(i => i.value == jobDetail?.workingForm);

  return (
    <>
      {/* section 4 */}
      <div className="py-[60px]">
        <div className="contain">
          {cvDetail && (
            <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
              <div className="flex items-center justify-between flex-wrap gap-y-[20px] mb-[20px]">
                <h1 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000]">
                  Thông tin CV
                </h1>
                <Link
                  href="/company-manage/cv/list"
                  className="font-[400] text-[14px] text-[#0088FF] underline"
                >
                  Quay lại danh sách
                </Link>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Họ tên: <span className="font-[500]">{cvDetail.fullName}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Email: <span className="font-[500]">{cvDetail.email}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Số điện thoại: <span className="font-[500]">{cvDetail.phone}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                File CV:
              </div>
              <div className="w-full h-[736px] bg-[#D9D9D9]">
                <iframe src={cvDetail.fileCV} className="w-full h-full"></iframe>
              </div>
            </div>
          )}
          {jobDetail && (
            <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
              <h2 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000] mb-[20px]">
                Thông tin công việc
              </h2>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Tên công việc:{" "}
                <span className="font-[500]">{jobDetail.title}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Mức lương: <span className="font-[500]">{jobDetail.salaryMin.toLocaleString("en-US")}$ - {jobDetail.salaryMax.toLocaleString("en-US")}$</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Cấp bậc: <span className="font-[500]">{position?.label}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Hình thức làm việc: <span className="font-[500]">{workingForm?.label}</span>
              </div>
              <div className="font-[400] text-[16px] text-black mb-[10px]">
                Công nghệ:{" "}
                <span className="font-[500]">{jobDetail.technologys.join(", ")}</span>
              </div>
              <Link href={`/company-manage/job/edit/${jobDetail._id}`} className="font-[400] text-[14px] text-[#0088FF] underline">
                Xem chi tiết công việc
              </Link>
            </div>
          )}
        </div>
      </div>
      {/* end section 4 */}
    </>
  )
}