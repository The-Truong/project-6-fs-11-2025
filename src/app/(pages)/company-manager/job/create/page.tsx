import Link from "next/link";

export default function Page () {
  return (
    <>
      {/* thêm mới công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex items-center justify-between flex-wrap gap-y-[20px] mb-[20px]">
              <h1 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000]">
                Thêm mới công việc
              </h1>
              <Link
                href=""
                className="font-[400] text-[14px] text-[#0088FF] underline"
              >
                Quay lại danh sách
              </Link>
            </div>
            <form
              action=""
              className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Tên công việc *
                </label>
                <input
                  type="text"
                  id="fullName"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mức lương tối thiểu ($)
                </label>
                <input
                  type="number"
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mức lương tối đa ($)
                </label>
                <input
                  type="number"
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Cấp bậc *
                </label>
                <select
                  name=""
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                >
                  <option value="">Cấp bậc</option>
                  <option value="">Intern</option>
                  <option value="">Fresher</option>
                  <option value="">Junior</option>
                  <option value="">Middle</option>
                  <option value="">Senior</option>
                  <option value="">Manager</option>
                </select>
              </div>
              <div className="">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Hình thức làm việc
                </label>
                <select
                  name=""
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                >
                  <option value="">Hình thức làm việc</option>
                  <option value="">Tại văn phòng</option>
                  <option value="">Làm từ xa</option>
                  <option value="">Linh hoạt</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor=""
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Các công nghệ
                </label>
                <input
                  type="text"
                  id=""
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="fileImage"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Danh sách ảnh *
                </label>
                <input
                  type="file"
                  id="fileImage"
                  multiple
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
              <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] justify-self-start px-[20px]">
                Tạo mới
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* hết thêm mới công việc */}
    </>
  )
}