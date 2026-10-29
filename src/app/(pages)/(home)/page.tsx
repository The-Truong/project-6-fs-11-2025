import Link from "next/link";
import { FaMagnifyingGlass, FaUserTie } from "react-icons/fa6";

export default function Page() {
  return (
    <>
      <div className="py-[60px] bg-[#000065]">
        <div className="contain">
          <h1 className="font-[700] text-[28px] text-white text-center mb-[30px]">
            887 Việc làm IT cho Developer "Chất"
          </h1>
          <form action="" className="flex gap-x-[15px] gap-y-[12px] mb-[30px] md:flex-nowrap flex-wrap">
            <div className="md:w-[240px] w-full bg-white px-[9px] rounded-[4px]">
              <select name="" id=""
                className="h-[56px] w-full font-[500] text-[16px] text-[#121212]">
                <option value="">Tất cả tỉnh thành</option>
                <option value="">Hà Nội</option>
                <option value="">Đà Nẵng</option>
              </select>
            </div>
            
            <input type="text" name="" id="" placeholder="Nhập từ khoá..."
              className="h-[56px] flex-1 px-[20px] rounded-[4px] font-[500] text-[16px] text-[#121212] bg-white" />
            <button className="md:w-[240px] w-full h-[56px] rounded-[4px] bg-[#0088FF] font-[500] text-[16px] text-white flex items-center justify-center gap-[10px]">
              <FaMagnifyingGlass className="text-[20px]"/>
              Tìm Kiếm
            </button>
          </form>
          <div className="flex flex-wrap gap-x-[12px] gap-y-[15px] items-center">
            <div className="font-[500] text-[16px] text-[#DEDEDE]">Mọi người đang tìm kiếm:</div>
            <div className="flex flex-wrap gap-[10px]">
              <Link href="" className="font-[500] text-[16px] text-[#DEDEDE] hover:text-white py-[8px] px-[22px] bg-[#121212] hover:bg-[#414042] border-solid border-[1px] border-[#414042] rounded-[20px]">
                ReactJS
              </Link>
            </div>
          </div>
        </div>
      </div>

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
