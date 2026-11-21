"use client"
import { Pagination } from "@/app/components/pagination/Pagination";
import { positionList, workingFormList } from "@/config/variable"
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { FaBriefcase, FaUserTie } from "react-icons/fa6";
import { toast } from "sonner";

// 1. Tách logic và giao diện cần dùng useSearchParams ra một component con
function JobManagerContent() {
  const [jobList, setJobList] = useState([]);
  const [pagination, setPagination] = useState<any>(null);
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/list?page=${page}`, {
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setJobList(data.jobs);
          setPagination(data.pagination);
        }
      })
  }, [page, count])
  
  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa công việc này không?");
    if(isConfirm) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/delete/${id}`, {
        method: "DELETE",
        credentials: "include" // gửi kèm cookie
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          toast.success(data.message);
          setCount(count + 1);
        }
      })
    }
  }

  return (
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
                      href={`/company-manage/job/edit/${item.id}`}
                      className="inline-block font-[400] text-[14px] text-black bg-[#FFB200] py-[8px] px-[20px] rounded-[4px]"
                    >
                      Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="inline-block font-[400] text-[14px] text-white bg-[#FF0000] py-[8px] px-[20px] rounded-[4px]"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <Pagination pagination={pagination} page={page} />
      </div>
    </div>
  )
}

// 2. Component Page chính bọc Suspense bên ngoài
export default function Page() {
  return (
    <Suspense fallback={<div className="py-[60px] text-center">Đang tải danh sách...</div>}>
      <JobManagerContent />
    </Suspense>
  )
}