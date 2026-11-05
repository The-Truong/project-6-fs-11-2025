import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [infoUser, setInforUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/check`, {
      credentials: "include" //giữ và gửi được cookie
    })
    .then(res => res.json())
    .then(data => {
      if(data.code == "error"){
        setIsLogin(false);
      }
      if(data.code == "success"){
        setIsLogin(true);
        setInforUser(data.infoUser);
      }
    })
    .catch((error) => {
      console.log("error: ", error);
    })
  },[pathname]);

  return {
    isLogin: isLogin,
    infoUser: infoUser
  };
}