import { CardCompany } from "@/app/components/card/CardCompany";
import { Section1 } from "@/app/components/section/Section1";

export default function Page() {
  return (
    <>
      {/* section 1 */}
      <Section1 />
      {/* end section 1 */}

      {/* section 2 */}
      <div className="py-[60px]">
        <div className="contain">
          <h2 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[30px] text-center">
            Nhà tuyển dụng hàng đầu
          </h2>
          <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-x-[20px] gap-x-[10px] gap-y-[20px]">
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
            <CardCompany />
          </div>
        </div>
      </div>
      {/* end section 2 */}

    </>
  );
}
