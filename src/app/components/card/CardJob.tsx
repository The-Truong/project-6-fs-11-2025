import Link from "next/link"
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6"

export const CardJob = () => {
  return (
    <>
      <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
        <Link href="" className="">
          <div className="py-[20px] px-[16px] inner-body text-center">
            <div className="bg-white w-[116px] aspect-square rounded-[8px] mx-auto inner-image mb-[20px] flex items-center justify-center">
              <img
                src="/assets/images/logo-item.png"
                alt=""
                className="p-[10px] w-full h-full object-contain"
              />
            </div>
            <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[6px]">
              Frontend Engineer (ReactJS)
            </h3>
            <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">
              LG CNS Việt Nam
            </div>
            <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
              1.000$ - 1.500$
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
              <FaUserTie className="text-[16px]"/>
              Fresher
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
              <FaBriefcase className="text-[16px]"/>
              Tại văn phòng
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
              <FaLocationDot className="text-[16px]"/>
              Ha Noi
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
          </div>
        </Link>
      </div>
    </>
  )
}