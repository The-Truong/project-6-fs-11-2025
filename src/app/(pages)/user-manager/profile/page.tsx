export default function Page () {
  return (
    <>
      {/* thông tin cá nhân */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
              Thông tin cá nhân
            </h2>
            <form
              action=""
              className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
            >
              <div className="sm:col-span-2">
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
              <div className="sm:col-span-2">
                <label
                  htmlFor="fileImage"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Avatar
                </label>
                <input
                  type="file"
                  id="fileImage"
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
                  Số điện thoại
                </label>
                <input
                  type="text"
                  id="phone"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] justify-self-start px-[20px]">
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* hết thông tin cá nhân */}
    </>
  )
}