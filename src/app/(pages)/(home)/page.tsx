import { Section1 } from "@/app/components/section/Section1";
import Link from "next/link";
import { FaUserTie } from "react-icons/fa6";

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
            <div className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item">
              <Link href="" className="">
                <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[16px] sm:px-[16px] px-[8px] inner-body">
                  <div className="bg-white sm:w-[160px] w-[125px] aspect-square rounded-[8px] mx-auto inner-image flex items-center justify-center">
                    <img
                      src="/assets/images/logo-item.png"
                      alt=""
                      className="p-[10px] w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="sm:mt-[24px] mt-[16px] line-clamp-2 font-[700] sm:text-[18px] text-[14px] text-[#121212] text-center sm:h-[54px] h-[42px]">
                    LG Electronics Development Vietnam (LGEDV)
                  </h3>
                </div>
                <div className="bg-[#F7F7F7] flex items-center sm:justify-between justify-center sm:flex-no-wrap flex-wrap py-[12px] px-[16px] gap-[12px]">
                  <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                    Ho Chi Minh
                  </div>
                  <div className="inline-flex items-center gap-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                    <FaUserTie className="text-[16px] text-[#000096]"/>
                    5 Việc làm
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* end section 2 */}

    </>
  );
}
