"use client"
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBriefcase, FaUserTie } from "react-icons/fa6";
import { toast } from "sonner";
import { positionList, workingFormList } from "@/config/variable"
export default function Page () {
  const [jobList, setJobList] = useState([]);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/list`, {
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setJobList(data.jobs);
        }
      })
  }, [])

  return (
    <>
      {/* Quản lý công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="flex items-center justify-between flex-wrap gap-[20px] mb-[20px]">
            <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212]">
              Quản lý công việc
            </h1>
            <Link
              href="/company-manage/job/create"
              className="font-[400] text-[14px] text-white py-[8px] px-[20px] bg-[#0088FF] rounded-[4px] cursor-pointer"
            >
              Thêm mới
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            {jobList.map((item: any) => {
              const position = positionList.find(i => i.value == item.position);
              const workingForm = workingFormList.find(i => i.value == item.workingForm);
              return (
                <div key={item.id} className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
                  <div className="py-[20px] px-[16px] inner-body text-center">
                    <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[12px]">
                      {item.title}
                    </h3>
                    <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                      {item.salaryMin.toLocaleString("en-US")}$ - {item.salaryMax.toLocaleString("en-US")}$
                    </div>
                    <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                      <FaUserTie className="text-[16px]" />
                      {position?.label}
                    </div>
                    <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
                      <FaBriefcase className="text-[16px]" />
                      {workingForm?.label}
                    </div>
                    <div className="flex items-center justify-center gap-[8px] flex-wrap">
                      {item.technologies.map((itemTech: string, indexTech: number ) => (
                        <div key={indexTech} className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                          {itemTech}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-[12px] mt-[20px]">
                      <Link
                        href="#"
                        className="inline-block font-[400] text-[14px] text-black bg-[#FFB200] py-[8px] px-[20px] rounded-[4px]"
                      >
                        Sửa
                      </Link>
                      <Link
                        href="#"
                        className="inline-block font-[400] text-[14px] text-white bg-[#FF0000] py-[8px] px-[20px] rounded-[4px]"
                      >
                        Xóa
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-[30px]">
            <select
              name=""
              id=""
              className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] py-[12px] px-[18px] font-[400] text-[16px] text-[#414042]"
            >
              <option value="">Trang 1</option>
              <option value="">Trang 2</option>
              <option value="">Trang 3</option>
            </select>
          </div>
        </div>
      </div>
      {/* hết quản lý công việc */}
    </>
  )
}