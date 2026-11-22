import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link"
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6"

export const CardJob = (props: {
  item: any
}) => {
  const { item } = props;
  
  const position = positionList.find(i => i.value == item.position);
  const workingForm = workingFormList.find(i => i.value == item.workingForm);

  return (
    <>
      <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
        <Link href={`/job/detail/${item.id}`} className="">
          <div className="py-[20px] px-[16px] inner-body text-center">
            <div className="bg-white w-[116px] aspect-square rounded-[8px] mx-auto inner-image mb-[20px] flex items-center justify-center">
              <img
                src={item.companyLogo}
                alt={item.companyName}
                className="p-[10px] w-full h-full object-contain"
              />
            </div>
            <h3 className="line-clamp-2 font-[700] text-[18px] text-[#121212] mb-[6px]">
              {item.title}
            </h3>
            <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">
              {item.companyName}
            </div>
            <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
              {item.salaryMin.toLocaleString("en-US")}$ - {item.salaryMax.toLocaleString("en-US")}$
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
              <FaUserTie className="text-[16px]"/>
              {position?.label}
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
              <FaBriefcase className="text-[16px]"/>
              {workingForm?.label}
            </div>
            <div className="flex items-center justify-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[12px]">
              <FaLocationDot className="text-[16px]"/>
              {item.cityName}
            </div>
            <div className="flex items-center justify-center gap-[8px] flex-wrap">
              {item.technologies.map((itemTech: string, indexTech: number ) => (
                <div key={indexTech} className="font-[400] text-[12px] text-[#414042] border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px]">
                  {itemTech}
                </div>
              ))}
            </div>
          </div>
        </Link>
      </div>
    </>
  )
}