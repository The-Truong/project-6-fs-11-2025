"use client"
import Link from "next/link"
import { useRouter } from "next/navigation";
import { FaMagnifyingGlass } from "react-icons/fa6"

export const Section1 = () => {
  const router = useRouter();
  const handleSearch = (event: any) => {
    event.preventDefault();
    const city = event.target.city.value;
    const keyword = event.target.keyword.value;
    router.push(`/search?city=${city}&keyword=${keyword}`);
  }

  return (
    <>
      <div className="py-[60px] bg-[#000065]">
        <div className="contain">
          <h1 className="font-[700] text-[28px] text-white text-center mb-[30px]">
            887 Việc làm IT cho Developer "Chất"
          </h1>
          <form onSubmit={handleSearch} className="flex gap-x-[15px] gap-y-[12px] mb-[30px] md:flex-nowrap flex-wrap">
            <div className="md:w-[240px] w-full bg-white px-[9px] rounded-[4px]">
              <select name="city"
                className="h-[56px] w-full font-[500] text-[16px] text-[#121212]">
                <option value="">Tất cả tỉnh thành</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
              </select>
            </div>
            
            <input type="text" name="keyword" placeholder="Nhập từ khoá..."
              className="h-[56px] flex-1 px-[20px] rounded-[4px] font-[500] text-[16px] text-[#121212] bg-white" />
            <button className="md:w-[240px] w-full h-[56px] rounded-[4px] bg-[#0088FF] font-[500] text-[16px] text-white flex items-center justify-center gap-[10px]">
              <FaMagnifyingGlass className="text-[20px]"/>
              Tìm Kiếm
            </button>
          </form>
          <div className="flex flex-wrap gap-x-[12px] gap-y-[15px] items-center">
            <div className="font-[500] text-[16px] text-[#DEDEDE]">Mọi người đang tìm kiếm:</div>
            <div className="flex flex-wrap gap-[10px]">
              <Link href="/search?language=ReactJS" className="font-[500] text-[16px] text-[#DEDEDE] hover:text-white py-[8px] px-[22px] bg-[#121212] hover:bg-[#414042] border-solid border-[1px] border-[#414042] rounded-[20px]">
                ReactJS
              </Link>
              <Link href="/search?language=NodeJS" className="font-[500] text-[16px] text-[#DEDEDE] hover:text-white py-[8px] px-[22px] bg-[#121212] hover:bg-[#414042] border-solid border-[1px] border-[#414042] rounded-[20px]">
                NodeJS
              </Link>
              <Link href="/search?language=JavaScript" className="font-[500] text-[16px] text-[#DEDEDE] hover:text-white py-[8px] px-[22px] bg-[#121212] hover:bg-[#414042] border-solid border-[1px] border-[#414042] rounded-[20px]">
                JavaScript
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}