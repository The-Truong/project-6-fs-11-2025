"use client"
import { CardJob } from "@/app/components/card/CardJob";
import { Section1 } from "@/app/components/section/Section1";
import { positionList, workingFormList } from "@/config/variable";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function JobSearchContent() {
  const [jobList, setJobList] = useState<any>([]);
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const language = params.get("language") || '';
  const city = params.get("city") || '';
  const company = params.get("company") || '';
  const keyword = params.get("keyword") || '';
  const position = params.get("position") || '';
  const workingForm = params.get("workingForm") || '';
  useEffect(() => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/search?language=${language}&city=${city}&company=${company}&keyword=${keyword}&position=${position}&workingForm=${workingForm}`)
      .then(res => res.json())
      .then(data => {
        if(data.code == "success") {
          setJobList(data.jobs);
        }
      })
  }, [language, city, company, keyword, position, workingForm]);

  const handleFilter = (event: any, name: string) => {
    const value = event.target.value;
    
    const current = new URLSearchParams(Array.from(params.entries()));

    if (!value) {
      current.delete(name);
    } else {
      current.set(name, value);
    }

    const search = current.toString();
    const query = search ? `?${search}` : '';

    // Điều hướng đến URL mới
    router.push(`${pathname}${query}`);
  }

  return (
    <>
      {/* section 1 */}
      <Section1 />
      {/* end section 1 */}

      {/* section 3 */}
      <div className="py-[60px]">
        <div className="contain">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            {jobList.length} việc làm{" "}
            <span className="text-[#0088FF]">
              {language} {city} {company} {keyword}
            </span>
          </h2>
          <div className="filter rounded-[8px] py-[10px] px-[20px] flex items-center flex-wrap gap-[12px] mb-[30px]">
            <select
              onChange={(event) => handleFilter(event, "position")}
              defaultValue={position}
              className="font-[400] text-[16px] text-[#414042] py-[8px] px-[18px] border-[1px] border-[#DEDEDE] rounded-[20px]"
            >
              <option value="">Cấp bậc</option>
              {positionList.map((item, index) => (
                <option value={item.value} key={index}>{item.label}</option>
              ))}
            </select>
            <select
              onChange={(event) => handleFilter(event, "workingForm")}
              defaultValue={workingForm}
              className="font-[400] text-[16px] text-[#414042] py-[8px] px-[18px] border-[1px] border-[#DEDEDE] rounded-[20px]"
            >
              <option value="">Hình thức làm việc</option>
              {workingFormList.map((item, index) => (
                <option value={item.value} key={index}>{item.label}</option>
              ))}
            </select>
          </div>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            {jobList.map((item: any) => (
              <CardJob key={item.id} item={item}/>
            ))}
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

export default function Page () {
  return (
    <Suspense>
      <JobSearchContent />
    </Suspense>
  )
};