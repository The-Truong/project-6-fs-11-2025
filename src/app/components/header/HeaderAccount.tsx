import Link from "next/link"

export const HeaderAccount = (props: {
  isLogin: boolean,
  infoUser: any
}) => {
  const { isLogin, infoUser } = props;

  const companyName = [
    {
      name: "Thông tin công ty",
      link: "#",
    },
    {
      name: "Quản lý công việc",
      link: "#",
    },
    {
      name: "Quản lý CV",
      link: "#",
    },
    {
      name: "Đăng xuất",
      link: "#",
    }
  ]

  const userMenu = [
    {
      name: "Thông tin cá nhân",
      link: "#",
    },
    {
      name: "Quản lý CV đã gửi",
      link: "#",
    },
    {
      name: "Đăng xuất",
      link: "/logout",
    }
  ]
  return(
    <>
      <div className="font-[600] sm:text-[16px] text-[12px] text-white relative group/sub-1">
        {isLogin ? (<>
          {/* đã đăng nhập vào user*/}
          <Link href="" className="">
            {infoUser.fullName}
          </Link>
          <ul className="w-[180px] bg-[#000065] rounded-[4px] absolute top-[100%] right-0 group-hover/sub-1:block hidden">
            {userMenu.map((item, index) => (
              <li key={index} className="px-[16px] py-[10px] rounded-[4px] hover:bg-[#000096]">
                <Link href={item.link} className="text-[16px] font-[600] text-white">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* đã đăng nhập vào company*/}
          {/* <Link href="" className="">
            LG Elect...
          </Link>
          <ul className="w-[180px] bg-[#000065] rounded-[4px] absolute top-[100%] right-0 group-hover/sub-1:block hidden">
            {companyName.map((item, index) => (
              <li key={index} className="px-[16px] py-[10px] rounded-[4px] hover:bg-[#000096]">
                <Link href={item.link} className="text-[16px] font-[600] text-white">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul> */}
          </>) : (<>
          {/* chưa đăng nhập */}
          <Link href="/user/login" className="">
            Đăng Nhập
          </Link>
          <span className="">/</span>
          <Link href="/user/register" className="">
            Đăng Ký
          </Link>
        </>)}
      </div>
    </>
  )
}