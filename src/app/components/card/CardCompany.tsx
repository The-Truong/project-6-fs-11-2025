import Link from "next/link"
import { FaUserTie } from "react-icons/fa6"

export const CardCompany = (props: {
  item: any
}) => {
  const { item } = props;
  return (
    <>
      <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
        <Link href={`/company/detail/${item.id}`} className="">
          <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[16px] sm:px-[16px] px-[8px] inner-body">
            <div className="bg-white sm:w-[160px] w-[125px] aspect-square rounded-[8px] mx-auto inner-image flex items-center justify-center">
              <img
                src={item.logo}
                alt={item.companyName}
                className="p-[10px] w-full h-full object-contain"
              />
            </div>
            <h3 className="sm:mt-[24px] mt-[16px] line-clamp-2 font-[700] sm:text-[18px] text-[14px] text-[#121212] text-center sm:h-[54px] h-[42px]">
              {item.companyName}
            </h3>
          </div>
          <div className="bg-[#F7F7F7] flex items-center sm:justify-between justify-center sm:flex-no-wrap flex-wrap py-[12px] px-[16px] gap-[12px]">
            <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
              {item.city}
            </div>
            <div className="inline-flex items-center gap-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
              <FaUserTie className="text-[16px] text-[#000096]"/>
              {item.totalJob} Việc làm
            </div>
          </div>
        </Link>
      </div>
    </>
  )
}