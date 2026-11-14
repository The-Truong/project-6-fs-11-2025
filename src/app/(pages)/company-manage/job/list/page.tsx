import Link from "next/link";
import { FaBriefcase, FaUserTie } from "react-icons/fa6";

export default function Page () {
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
            <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
              <div className="py-[20px] px-[16px] inner-body text-center">
                <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[12px]">
                  Frontend Engineer (ReactJS)
                </h3>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                  1.000$ - 1.500$
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]" />
                  Fresher
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
                  <FaBriefcase className="text-[16px]" />
                  Tại văn phòng
                </div>
                <div className="flex items-center justify-center gap-[8px] flex-wrap">
                  <div className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                    ReactJS
                  </div>
                  <div className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                    NextJS
                  </div>
                  <div className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                    Javascript
                  </div>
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