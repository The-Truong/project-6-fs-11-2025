export default function Page () {
  return (
    <>
      {/* section 4 */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="md:w-[602px] w-full mx-auto">
            <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] py-[50px] px-[20px]">
              <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px] text-center">
                Đăng ký (Ứng viên)
              </h2>
              <form action="" className="grid gap-y-[15px]">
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
                    htmlFor=""
                    className="font-[500] text-[14px] text-black block mb-[5px]"
                  >
                    Mật khẩu *
                  </label>
                  <input
                    type="text"
                    id=""
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="">
                  <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] w-full">
                    Đăng ký
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* end section 4 */}
    </>
  )
}