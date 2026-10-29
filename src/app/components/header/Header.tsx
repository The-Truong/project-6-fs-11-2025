import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6"

export const Header = () => {
  return (
    <>
      <header className="bg-[#000071] py-[15px]">
        <div className="contain">
          <div className="flex items-center justify-between">
            <Link href="" className="font-[800] sm:text-[28px] text-[20px] text-white lg:flex-none flex-1">
              28.ITJobs
            </Link>
            <nav className="lg:block hidden">
              <ul className="flex gap-x-[30px]">
                <li className="inline-flex gap-x-[8px] items-center relative group/sub-1">
                  <Link href="" className="font-[600] text-[16px] text-white">
                    Việc Làm IT
                  </Link>
                  <FaAngleDown className="text-[16px] text-white"/>
                  <ul
                    className="w-[280px] bg-[#000065] rounded-[4px] absolute top-[100%] left-0 group-hover/sub-1:block hidden">
                    <li
                      className="px-[16px] py-[10px] rounded-[4px] flex items-center justify-between hover:bg-[#000096] relative group/sub-2">
                      <Link href="" className="text-[16px] font-[600] text-white">
                        Việc làm IT theo kỹ năng
                      </Link>
                      <FaAngleRight className="text-[16px] text-white"/>
                      <ul
                        className="w-[280px] bg-[#000065] rounded-[4px] absolute top-0 left-[100%]  group-hover/sub-2:block hidden">
                        <li className="px-[16px] py-[10px] rounded-[4px] hover:bg-[#000096]">
                          <Link href="" className="font-[600] text-[16px] text-white">
                            ReactJS
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="inline-flex gap-x-[8px] items-center relative group/sub-1">
                  <Link href="" className="font-[600] text-[16px] text-white">
                    Top Công Ty IT
                  </Link>
                  <FaAngleDown className="text-[16px] text-white"/>
                </li>
                <li className="inline-flex gap-x-[8px] items-center relative group/sub-1">
                  <Link href="" className="font-[600] text-[16px] text-white">
                    Nhà Tuyển Dụng
                  </Link>
                  <FaAngleDown className="text-[16px] text-white"/>
                </li>
              </ul>
            </nav>
            <div className="font-[600] sm:text-[16px] text-[12px] text-white">
              <Link href="" className="">
                Đăng Nhập
              </Link>
              <span className="">/</span>
              <Link href="" className="">
                Đăng Ký
              </Link>
            </div>
            <button className="text-white text-[22px] lg:hidden block ml-[12px] cursor-pointer">
              <FaBars />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}