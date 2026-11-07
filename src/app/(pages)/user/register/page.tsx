"use client"
import JustValidate from 'just-validate';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';

export default function Page () {
  const router = useRouter();

  useEffect(() => {
    const validator = new JustValidate('#registerForm');

    validator
      .addField('#fullName', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập họ tên!',
        },
        {
          rule: 'minLength',
          value: 5,
          errorMessage: 'Họ tên phải có ít nhất 5 ký tự!',
        },
        {
          rule: 'maxLength',
          value: 50,
          errorMessage: 'Họ tên không được vượt quá 50 ký tự!',
        },
      ])
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập email!',
        },
        {
          rule: 'email',
          errorMessage: 'Email không đúng định dạng!',
        },
      ])
      .addField('#password', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mật khẩu!',
        },
        {
          rule: 'strongPassword',
          errorMessage: (value: string) => {
            let html = ``;
            if(value.length < 8){
              html += `
                <div>Mật khẩu cần tối thiểu 8 ký tự!<div>
              `
            }
            if(!/[A-Z]/.test(value)){
              html += `
                <div>Mật khẩu cần tối thiểu 1 chữ cái viết hoa!<div>
              `
            }
            if(!/[a-z]/.test(value)){
              html += `
                <div>Mật khẩu cần tối thiểu 1 chữ cái viết thường!<div>
              `
            }
            if(!/[0-9]/.test(value)){
              html += `
                <div>Mật khẩu cần tối thiểu 1 chữ số!<div>
              `
            }
            if(!/[!@#$%^&*(),.?":{}|<>]/.test(value)){
              html += `
                <div>Mật khẩu cần tối thiểu 1 ký tự đặc biệt!<div>
              `
            }
            return html;
          }
        }
      ])
      .onSuccess((event: any) => {
        const fullName = event.target.fullName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;
        
        const dataFinal = {
          fullName: fullName,
          email: email,
          password: password
        }

        fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/register`, {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(dataFinal),
        })
          .then(res => res.json())
          .then(data => {
            if(data.code == "error"){
              toast.error(data.message);
            }
            if(data.code == "success"){
              //in ra thông báo thành công
              toast.success(data.message);
              //chuyển hướng sang trang đăng nhập
              router.push("/user/login");
            }
          })
          .catch((error) => {
            toast.error("Hệ thống có lỗi! Vui lòng thử lại sau");
            console.log("error: ", error);
          })
      })
  },[])
  
  return (
    <>
      {/* section 4 */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="md:w-[602px] w-full mx-auto">
            <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] py-[50px] px-[20px]">
              <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px] text-center">
                Đăng ký (Ứng viên)
              </h2>
              <form id="registerForm" className="grid gap-y-[15px] gap-x-[20px]">
                <div className="">
                  <label
                    htmlFor="fullName"
                    className="font-[500] text-[14px] text-black block mb-[5px]"
                  >
                    Họ tên *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    autoComplete="username"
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
                    name="email"
                    autoComplete="email"
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="">
                  <label
                    htmlFor="password"
                    className="font-[500] text-[14px] text-black block mb-[5px]"
                  >
                    Mật khẩu *
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    autoComplete="current-password"
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="">
                  <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] w-full">
                    Đăng ký
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* end section 4 */}
    </>
  )
}