"use client"
import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaArrowRightLong, FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";
import { toast } from "sonner";

export const Detail = (props: {
  id: string
}) => {
  const { id } = props;
  const [jobDetail, setJobDetail] = useState<any>(null);
  
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/detail/${id}`)
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setJobDetail(data.jobDetail);
        }
      })
  },[id])

  const position = positionList.find(i => i.value == jobDetail?.position);

  const workingForm = workingFormList.find(i => i.value == jobDetail?.workingForm);

  return (
    <>
      {jobDetail && (
        <div className="pt-[30px] pb-[60px]">
          <div className="contain">
            <div className="grid lg:grid-cols-[770fr_395fr] gap-[20px]">
              {/* left */}
              <div className="">
                <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
                  <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[10px]">
                    {jobDetail.title}
                  </h1>
                  <div className="font-[400] text-[16px] text-[#414042] mb-[10px]">
                    {jobDetail.companyName}
                  </div>
                  <div className="font-[700] text-[20px] text-[#0088FF] mb-[20px]">
                    {jobDetail.salaryMin.toLocaleString("en-US")}$ - {jobDetail.salaryMax.toLocaleString("en-US")}$
                  </div>
                  <Link
                    href="#apply"
                    className="bg-[#0088FF] rounded-[4px] flex items-center justify-center font-[700] text-[16px] text-white h-[48px] mb-[20px]"
                  >
                    Ứng tuyển
                  </Link>
                  <div className="mb-[20px] grid grid-cols-3 sm:gap-[16px] gap-[8px]">
                    {jobDetail.images.map((item: string, index: number) => (
                      <img
                        key={index}
                        src={item}
                        alt=""
                        className="w-full aspect-[232/145] rounded-[4px] object-contain border-[1px] border-[#d2d2d2]"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                    <FaUserTie className="text-[16px]" />
                    {position?.label}
                  </div>
                  <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                    <FaBriefcase className="text-[16px]" />
                    {workingForm?.label}
                  </div>
                  <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                    <FaLocationDot className="text-[16px]" />
                    {jobDetail.companyAddress}
                  </div>
                  <div className="flex items-center gap-[8px] flex-wrap">
                    {jobDetail.technologies.map((itemTech: string, indexTech: number ) => (
                      <div key={indexTech} className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                        {itemTech}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
                  <div dangerouslySetInnerHTML={{__html: jobDetail.description}} />
                </div>
                <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
                  <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
                    Ứng tuyển ngay
                  </h2>
                  <form action="" id="apply" className="grid gap-[15px]">
                    <div className="">
                      <label
                        htmlFor="fullName"
                        className="font-[500] text-[14px] text-black block mb-[5px]"
                      >
                        Họ tên *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                      />
                    </div>
                    <div className="">
                      <label
                        htmlFor="email"
                        className="font-[500] text-[14px] text-black block mb-[5px]"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                      />
                    </div>
                    <div className="">
                      <label
                        htmlFor="phone"
                        className="font-[500] text-[14px] text-black block mb-[5px]"
                      >
                        Số điện thoại *
                      </label>
                      <input
                        type="text"
                        id="phone"
                        className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                      />
                    </div>
                    <div className="">
                      <label
                        htmlFor="fileCV"
                        className="font-[500] text-[14px] text-black block mb-[5px]"
                      >
                        File CV dạng PDF *
                      </label>
                      <input
                        type="file"
                        accept="application/pdf"
                        id="fileCV"
                        className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                      />
                    </div>
                    <button className="bg-[#0088FF] rounded-[4px] flex items-center justify-center font-[700] text-[16px] text-white h-[48px] mb-[20px]">
                      Gửi CV ứng tuyển
                    </button>
                  </form>
                </div>
              </div>
              {/* right */}
              <div className="">
                <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
                  <div className="flex items-start gap-x-[12px]">
                    <img
                      src={jobDetail.companyLogo}
                      alt={jobDetail.companyName}
                      className="w-[100px] aspect-square rounded-[4px] object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-[700] text-[18px] text-[#121212] mb-[10px]">
                        {jobDetail.companyName}
                      </div>
                      <Link
                        href={`/company/detail/${jobDetail.companyId}`}
                        className="flex items-center gap-[8px] font-[400] text-[16px] text-[#0088FF]"
                      >
                        Xem công ty
                        <FaArrowRightLong />
                      </Link>
                    </div>
                  </div>
                  <div className="mt-[20px] grid span-[10px]">
                    <div className="flex items-center justify-between">
                      <div className="font-[400] text-[16px] text-[#A6A6A6]">
                        Mô hình công ty
                      </div>
                      <div className="font-[400] text-[16px] text-[#121212]">
                        {jobDetail.companyModel}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-[400] text-[16px] text-[#A6A6A6]">
                        Quy mô công ty
                      </div>
                      <div className="font-[400] text-[16px] text-[#121212]">
                        {jobDetail.companyEmployees}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-[400] text-[16px] text-[#A6A6A6]">
                        Thời gian làm việc
                      </div>
                      <div className="font-[400] text-[16px] text-[#121212]">
                        {jobDetail.companyWorkingTime}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-[400] text-[16px] text-[#A6A6A6]">
                        Làm việc ngoài giờ
                      </div>
                      <div className="font-[400] text-[16px] text-[#121212]">
                        {jobDetail.companyWorkingOverTime}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </>
  )
}