import { CardJob } from "@/app/components/card/CardJob";
import { Section1 } from "@/app/components/section/Section1";

export default function Page () {
  return (
    <>
      {/* section 1 */}
      <Section1 />
      {/* end section 1 */}

      {/* section 3 */}
      <div className="py-[60px]">
        <div className="contain">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            76 việc làm <span className="text-[#0088FF]">reactjs</span>
          </h2>
          <div className="filter rounded-[8px] py-[10px] px-[20px] flex items-center flex-wrap gap-[12px] mb-[30px]">
            <select
              name=""
              id=""
              className="font-[400] text-[16px] text-[#414042] py-[8px] px-[18px] border-[1px] border-[#DEDEDE] rounded-[20px]"
            >
              <option value="">Cấp bậc</option>
              <option value="">Intern</option>
              <option value="">Fresher</option>
              <option value="">Junior</option>
              <option value="">Middle</option>
              <option value="">Senior</option>
              <option value="">Manager</option>
            </select>
            <select
              name=""
              id=""
              className="font-[400] text-[16px] text-[#414042] py-[8px] px-[18px] border-[1px] border-[#DEDEDE] rounded-[20px]"
            >
              <option value="">Hình thức làm việc</option>
              <option value="">Tại văn phòng</option>
              <option value="">Làm từ xa</option>
              <option value="">Linh hoạt</option>
            </select>
          </div>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            <CardJob />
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
};