import Link from "next/link";
import { FaBriefcase, FaCircleCheck, FaEnvelope, FaEye, FaPhone, FaUserTie } from "react-icons/fa6";

export default function Page () {
  return (
    <>
      {/* section 3 */}
      <div className="py-[60px]">
        <div className="contain">
          <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[20px]">
            Quản lý CV
          </h1>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
              <div className="py-[20px] px-[16px] inner-body text-center">
                <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[12px]">
                  Frontend Engineer (ReactJS)
                </h3>
                <div className="font-[400] text-[14px] text-black mb-[6px]">
                  Ứng viên: <span className="font-[700]">Lê Văn A</span>
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaEnvelope className="text-[16px]" />
                  levana@gmail.com
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
                  <FaPhone className="text-[16px]" />
                  0123456789
                </div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                  1.000$ - 1.500$
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]" />
                  Fresher
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />
                  Tại văn phòng
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaEye className="text-[16px]" />
                  Đã xem
                </div>
                <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#47BE02] mb-[12px]">
                  <FaCircleCheck className="text-[16px]" />
                  Đã duyệt
                </div>
                <div className="flex items-center justify-center flex-wrap gap-[8px]">
                  <Link
                    href="#"
                    className="inline-block font-[400] text-[14px] text-white bg-[#0088FF] py-[8px] px-[20px] rounded-[4px]"
                  >
                    Xem
                  </Link>
                  <Link
                    href="#"
                    className="inline-block font-[400] text-[14px] text-black bg-[#9FDB7C] py-[8px] px-[20px] rounded-[4px]"
                  >
                    Duyệt
                  </Link>
                  <Link
                    href="#"
                    className="inline-block font-[400] text-[14px] text-white bg-[#FF5100] py-[8px] px-[20px] rounded-[4px]"
                  >
                    Từ chối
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
      {/* end section 3 */}
    </>
  )
}