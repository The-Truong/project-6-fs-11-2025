export default function Page () {
  return (
    <>
      {/* thông tin công ty */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h1 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
              Thông tin công ty
            </h1>
            <form
              action=""
              className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="companyName"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Tên công ty *
                </label>
                <input
                  type="text"
                  id="companyName"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="fileImage"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  id="fileImage"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Thành phố
                </label>
                <select
                  name=""
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                >
                  <option value="" className="">
                    Bắc Ninh
                  </option>
                  <option value="" className="">
                    Hà Nội
                  </option>
                  <option value="" className="">
                    Hồ Chí Minh
                  </option>
                </select>
              </div>
              <div className="">
                <label
                  htmlFor="address"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Địa chỉ
                </label>
                <input
                  type="text"
                  id="address"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mô hình công ty
                </label>
                <input
                  type="text"
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Quy mô công ty
                </label>
                <input
                  type="text"
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="timeIn"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Thời gian làm việc
                </label>
                <input
                  type="text"
                  id="timeIn"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="timeOut"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Làm việc ngoài giờ
                </label>
                <input
                  type="text"
                  id="timeOut"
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
                <label
                  htmlFor="describe"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mô tả chi tiết
                </label>
                <textarea
                  id="describe"
                  className="w-full h-[350px] px-[20px] py-[14px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  defaultValue={""}
                />
              </div>
              <div className="sm:col-span-2">
                <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] px-[20px]">
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* hết thông tin công ty */}
    </>
  )
}