import Link from "next/link";

export default function Page () {
  return (
    <>
      {/* section 4 */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex items-center justify-between flex-wrap gap-y-[20px] mb-[20px]">
              <h1 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000]">
                Thông tin CV
              </h1>
              <Link
                href="#"
                className="font-[400] text-[14px] text-[#0088FF] underline"
              >
                Quay lại danh sách
              </Link>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Họ tên: <span className="font-[500]">Lê Văn A</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Email: <span className="font-[500]">levana@gmail.com</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Số điện thoại: <span className="font-[500]">0123456789</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              File CV:
            </div>
            <div className="w-full h-[736px] bg-[#D9D9D9]"></div>
          </div>
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
            <h2 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000] mb-[20px]">
              Thông tin công việc
            </h2>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Tên công việc:{" "}
              <span className="font-[500]">Frontend Engineer (ReactJS)</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Mức lương: <span className="font-[500]">1.000$ - 1.500$</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Cấp bậc: <span className="font-[500]">Fresher</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Hình thức làm việc: <span className="font-[500]">Tại văn phòng</span>
            </div>
            <div className="font-[400] text-[16px] text-black mb-[10px]">
              Công nghệ:{" "}
              <span className="font-[500]">HTML5, CSS3, Javascript, ReactJS</span>
            </div>
            <Link href="" className="font-[400] text-[14px] text-[#0088FF] underline">
              Xem chi tiết công việc
            </Link>
          </div>
        </div>
      </div>
      {/* end section 4 */}
    </>
  )
}