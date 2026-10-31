import Link from "next/link";
import { FaArrowRightLong, FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";

export default function Page() {
  return (
    <>
      {/* chi tiết công việc */}
      <div className="pt-[30px] pb-[60px]">
        <div className="contain">
          <div className="grid lg:grid-cols-[770fr_395fr] gap-[20px]">
            {/* left */}
            <div className="">
              <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
                <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[10px]">
                  Front End Developer ( Javascript, ReactJS)
                </h1>
                <div className="font-[400] text-[16px] text-[#414042] mb-[10px]">
                  LG CNS Việt Nam
                </div>
                <div className="font-[700] text-[20px] text-[#0088FF] mb-[20px]">
                  1.000$ - 1.500$
                </div>
                <Link
                  href="#apply"
                  className="bg-[#0088FF] rounded-[4px] flex items-center justify-center font-[700] text-[16px] text-white h-[48px] mb-[20px]"
                >
                  Ứng tuyển
                </Link>
                <div className="mb-[20px] grid grid-cols-3 sm:gap-[16px] gap-[8px]">
                  <img
                    src="/assets/images/banner-1.png"
                    alt=""
                    className="w-full aspect-[232/145] rounded-[4px] object-cover"
                  />
                  <img
                    src="/assets/images/banner-2.png"
                    alt=""
                    className="w-full aspect-[232/145] rounded-[4px] object-cover"
                  />
                  <img
                    src="/assets/images/banner-3.png"
                    alt=""
                    className="w-full aspect-[232/145] rounded-[4px] object-cover"
                  />
                </div>
                <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                  <FaUserTie className="text-[16px]" />
                  Fresher
                </div>
                <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                  <FaBriefcase className="text-[16px]" />
                  Tại văn phòng
                </div>
                <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212] mb-[10px]">
                  <FaLocationDot className="text-[16px]" />
                  Tầng 15, tòa Keangnam Landmark 72, Mễ Trì, Nam Tu Liem, Ha Noi
                </div>
                <div className="flex items-center gap-[8px] flex-wrap">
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
              <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio,
                alias? Sit consequuntur corporis deleniti cum unde dicta
                perferendis, nobis, velit quidem sint iste nemo accusantium a aut
                labore veritatis est!
              </div>
              <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
                <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
                  Ứng tuyển ngay
                </h2>
                <form action="" id="apply" className="grid gap-[15px]">
                  <div className="">
                    <label
                      htmlFor="fullName"
                      className="font-[500] text-[14px] text-black block mb-[5px]"
                    >
                      Họ tên *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                    />
                  </div>
                  <div className="">
                    <label
                      htmlFor="email"
                      className="font-[500] text-[14px] text-black block mb-[5px]"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                    />
                  </div>
                  <div className="">
                    <label
                      htmlFor="phone"
                      className="font-[500] text-[14px] text-black block mb-[5px]"
                    >
                      Số điện thoại *
                    </label>
                    <input
                      type="text"
                      id="phone"
                      className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                    />
                  </div>
                  <div className="">
                    <label
                      htmlFor="fileCV"
                      className="font-[500] text-[14px] text-black block mb-[5px]"
                    >
                      File CV dạng PDF *
                    </label>
                    <input
                      type="file"
                      accept="application/pdf"
                      id="fileCV"
                      className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                    />
                  </div>
                  <button className="bg-[#0088FF] rounded-[4px] flex items-center justify-center font-[700] text-[16px] text-white h-[48px] mb-[20px]">
                    Gửi CV ứng tuyển
                  </button>
                </form>
              </div>
            </div>
            {/* right */}
            <div className="">
              <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
                <div className="flex items-start gap-x-[12px]">
                  <img
                    src="/assets/images/section-4-logo.png"
                    alt=""
                    className="w-[100px] aspect-square rounded-[4px] object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-[700] text-[18px] text-[#121212] mb-[10px]">
                      LG CNS Việt Nam
                    </div>
                    <Link
                      href="#"
                      className="flex items-center gap-[8px] font-[400] text-[16px] text-[#0088FF]"
                    >
                      Xem công ty
                      <FaArrowRightLong />
                    </Link>
                  </div>
                </div>
                <div className="mt-[20px] grid span-[10px]">
                  <div className="flex items-center justify-between">
                    <div className="font-[400] text-[16px] text-[#A6A6A6]">
                      Mô hình công ty
                    </div>
                    <div className="font-[400] text-[16px] text-[#121212]">
                      Sản phẩm
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-[400] text-[16px] text-[#A6A6A6]">
                      Quy mô công ty
                    </div>
                    <div className="font-[400] text-[16px] text-[#121212]">
                      151 - 300 nhân viên
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-[400] text-[16px] text-[#A6A6A6]">
                      Thời gian làm việc
                    </div>
                    <div className="font-[400] text-[16px] text-[#121212]">
                      Thứ 2 - Thứ 6
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-[400] text-[16px] text-[#A6A6A6]">
                      Làm việc ngoài giờ
                    </div>
                    <div className="font-[400] text-[16px] text-[#121212]">
                      Không có OT
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* hết chi tiết công việc */}
    </>
  )
}