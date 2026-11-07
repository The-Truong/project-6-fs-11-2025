"use client"
import { useRouter } from "next/navigation";
import { useEffect } from "react"
import { toast } from "sonner";

export default function () {
  const router = useRouter();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
      credentials: "include" //giữ và gửi được cookie
    })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          //in ra thông báo thành công
          toast.success(data.message);
          //chuyển hướng sang trang chủ
          router.push("/");
        }
      })
      .catch((error) => {
        toast.error("Hệ thống có lỗi! Vui lòng thử lại sau");
        console.log("error: ", error);
      })
  }, [])

  return (
    <></>
  )
}