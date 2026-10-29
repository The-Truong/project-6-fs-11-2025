import Link from "next/link"
import { FaBars } from "react-icons/fa6"
import { HeaderMenu } from "./HeaderMenu"
import { HeaderAccount } from "./HeaderAccount"

export const Header = () => {
  return (
    <>
      <header className="bg-[#000071] py-[15px]">
        <div className="contain">
          <div className="flex items-center justify-between">
            <Link href="" className="font-[800] sm:text-[28px] text-[20px] text-white lg:flex-none flex-1">
              28.ITJobs
            </Link>
            <HeaderMenu />
            <HeaderAccount />
            <button className="text-white text-[22px] lg:hidden block ml-[12px] cursor-pointer">
              <FaBars />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}