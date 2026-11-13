import Link from "next/link"
import { FaAngleDown, FaAngleRight } from "react-icons/fa6"

export const HeaderMenu = (props: { openMenu: boolean}) => {
  const { openMenu } = props;
  const menuList = [
    {
      name: "Việc làm IT",
      link: "#",
      children: [
        {
          name: "Việc làm IT theo kỹ năng",
          link: "#",
          children: [
            { name: "Reactjs", link: "#" },
            { name: "Nodejs", link: "#" },
            { name: "Javascript", link: "#" },
            { name: "HTML5", link: "#" },
            { name: "CSS3", link: "#" },
          ]
        },
        {
          name: "Việc làm IT theo công ty",
          link: "#",
        },
        {
          name: "Việc làm IT theo thành phố",
          link: "#",
        },
      ]
    },
    {
      name: "Top Công Ty IT",
      link: "#",
      children: [
        { name: "FPT Software", link: "#" },
        { name: "Techcombank", link: "#" },
        { name: "MB Bank", link: "#" },
      ]
    },
    {
      name: "Nhà Tuyển Dụng",
      link: "#",
      children: [
        { name: "Đăng Nhập", link: "/company/login" },
        { name: "Đăng Ký", link: "/company/register" },
      ]
    }
  ]

  return (
    <>
      <nav className={"lg:block " + (openMenu ? "fixed top-0 left-0 w-[280px] h-full bg-[#000065] z-999 lg:static lg:w-auto lg:h-auto lg:bg-transparent lg:z-auto" : "hidden") }>
        <ul className="flex gap-x-[30px] lg:flex-row flex-col">
          {menuList.map((menu, index) => {
            const hasChildren = menu.children && menu.children.length > 0;
            return (
              <li 
                key={index} 
                className={`inline-flex gap-x-[8px] items-center relative ${hasChildren ? "group/sub-1" : ""} lg:p-0 p-[10px] flex-wrap`}
              >
                <Link href={menu.link} className="font-[600] text-[16px] text-white">
                  {menu.name}
                </Link>
                {hasChildren && <FaAngleDown className="text-[16px] text-white" />}

                {/* Render Cấp 2 */}
                {hasChildren && (
                  <ul className="w-[280px] bg-[#000065] rounded-[4px] lg:absolute top-[100%] left-0 group-hover/sub-1:block hidden shadow-lg lg:mt-[0px] mt-[10px]">
                    {menu.children.map((child, childIndex) => {
                      const hasSubChildren = child.children && child.children.length > 0;
                      return (
                        <li 
                          key={childIndex}
                          className={`px-[16px] py-[10px] rounded-[4px] flex items-center justify-between hover:bg-[#000096] relative ${hasSubChildren ? "group/sub-2" : ""}`}
                        >
                          <Link href={child.link} className="text-[16px] font-[600] text-white">
                            {child.name}
                          </Link>
                          {hasSubChildren && <FaAngleRight className="text-[16px] text-white" />}

                          {/* Render Cấp 3 */}
                          {hasSubChildren && (
                            <ul className="w-[280px] bg-[#000065] rounded-[4px] absolute top-0 left-[100%] group-hover/sub-2:block hidden shadow-lg">
                              {child.children.map((subChild, subIndex) => (
                                <li key={subIndex} className="px-[16px] py-[10px] rounded-[4px] hover:bg-[#000096]">
                                  <Link href={subChild.link} className="font-[600] text-[16px] text-white">
                                    {subChild.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  )
}