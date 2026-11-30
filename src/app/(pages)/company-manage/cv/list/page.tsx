"use client"
import Link from "next/link";
import { FaBriefcase, FaCalendar, FaCircleCheck, FaEnvelope, FaEye, FaPhone, FaUserTie } from "react-icons/fa6";
import { Pagination } from "@/app/components/pagination/Pagination";
import { cvStatusList, positionList, workingFormList } from "@/config/variable"
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { toast } from "sonner";

function CvManagerContent () {
  const [cvList, setCvList] = useState([]);
  const [pagination, setPagination] = useState<any>(null);
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/list?page=${page}`, {
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setCvList(data.cvs);
          setPagination(data.pagination);
        }
      })
  }, [page, count])
  
  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa CV này không?");
    if(isConfirm) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/delete/${id}`, {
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

  const handleChangeStatus = (id: string, status: string) => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/change-status/${id}`, {
        method: "PATCH",
        credentials: "include", // gửi kèm cookie
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify({
          status: status
        })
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

  return (
    <>
      {cvList && (<>
        {/* section 3 */}
        <div className="py-[60px]">
          <div className="contain">
            <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[20px]">
              Quản lý CV
            </h1>
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
              {cvList.map((item: any) => {
                const position = positionList.find(i => i.value == item.position);
                const workingForm = workingFormList.find(i => i.value == item.workingForm);
                const status = cvStatusList.find(i => i.value == item.status);
                return (
                  <div key={item.id} className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
                    <div className="py-[20px] px-[16px] inner-body text-center">
                      <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[12px]">
                        {item.title}
                      </h3>
                      <div className="font-[400] text-[14px] text-black mb-[6px]">
                        Ứng viên: <span className="font-[700]">{item.fullName}</span>
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                        <FaEnvelope className="text-[16px]" />
                        {item.email}
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
                        <FaPhone className="text-[16px]" />
                        {item.phone}
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
                        <FaCalendar className="text-[16px]" />
                        {item.createdAt}
                      </div>
                      <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                        {item.salaryMin.toLocaleString("en-US")}$ - {item.salaryMax.toLocaleString("en-US")}$
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                        <FaUserTie className="text-[16px]" />
                        {position?.label}
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                        <FaBriefcase className="text-[16px]" />
                        {workingForm?.label}
                      </div>
                      <div className={"flex items-center justify-center gap-[8px] font-[400] text-[14px] mb-[6px] " + (item.viewed ? "text-[#121212]" : "text-[#FF0000]")}>
                        <FaEye className="text-[16px]" />
                        {item.viewed ? "Đã xem" : "Chưa xem"}
                      </div>
                      <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#47BE02] mb-[12px]" style={{
                        color: status?.color
                      }}>
                        <FaCircleCheck className="text-[16px]" />
                        {status?.label}
                      </div>
                      <div className="flex items-center justify-center flex-wrap gap-[8px] cursor-pointer">
                        <Link
                          href={`/company-manage/cv/detail/${item.id}`}
                          className="inline-block font-[400] text-[14px] text-white bg-[#0088FF] py-[8px] px-[20px] rounded-[4px]"
                        >
                          Xem
                        </Link>
                        {status?.value !== "approved" && (
                          <button
                            onClick={() => handleChangeStatus(item.id, "approved")}
                            className="inline-block font-[400] text-[14px] text-black bg-[#9FDB7C] py-[8px] px-[20px] rounded-[4px] cursor-pointer"
                          >
                            Duyệt
                          </button>
                        )}
                        {status?.value !== "rejected" && (
                          <button
                            onClick={() => handleChangeStatus(item.id, "rejected")}
                            className="inline-block font-[400] text-[14px] text-white bg-[#FF5100] py-[8px] px-[20px] rounded-[4px] cursor-pointer"
                          >
                            Từ chối
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="inline-block font-[400] text-[14px] text-white bg-[#FF0000] py-[8px] px-[20px] rounded-[4px] cursor-pointer"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
              )})}
            </div>
            <Pagination pagination={pagination} page={page} />
          </div>
        </div>
        {/* end section 3 */}
      </>)}
      
    </>
  )
}

export default function Page () {
  
  return (
    <Suspense>
      <CvManagerContent />
    </Suspense>
  )
}