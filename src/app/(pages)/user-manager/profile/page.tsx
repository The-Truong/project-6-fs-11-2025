"use client"
import { useAuth } from "@/hooks/useAuth";
import JustValidate from "just-validate";
import { useEffect, useState } from "react"
import { toast } from "sonner";
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";
// import { FilePond, registerPlugin } from 'react-filepond';
// import 'filepond/dist/filepond.min.css';
// import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type';
// import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
// import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';

// registerPlugin(FilePondPluginFileValidateType, FilePondPluginImagePreview);

export default function Page () {
  const { infoUser } = useAuth();
  const [avatars, setAvatars] = useState<any>([]);
  const [isValid, setIsValid] = useState(false);
  useEffect(() => {
    if(infoUser) {
      // hiển thị avatar mặc định
      if(infoUser.avatar) {
        setAvatars([
          {
          source: infoUser.avatar,
          }
        ])
      }

      // validate dữ liệu
      const validator = new JustValidate('#profileForm');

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
        .onFail(() => {
          setIsValid(false);
        })
        .onSuccess(() => {
          setIsValid(true);
        })
    }
    
  },[infoUser])
  
  const handleSubmit = (event: any) => {
    event.preventDefault(); // ngăn chặn hành vi load lại trang
    if(isValid) {
      const fullName = event.target.fullName.value;
      const email = event.target.email.value;
      const phone = event.target.phone.value;
      const avatar = avatars.length > 0 ? avatars[0].file : null;
      
      // tạo formdata
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("avatar", avatar);

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/profile`, {
        method: "PATCH",
        body: formData,
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          toast.success(data.message);
        }
      })
    }
  }

  return (
    <>
      {/* thông tin cá nhân */}
      {infoUser && (<>
        <div className="py-[60px]">
          <div className="contain">
            <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
              <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
                Thông tin cá nhân
              </h2>
              <form
                id="profileForm"
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
              >
                <div className="sm:col-span-2">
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
                    defaultValue={infoUser.fullName}
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fileImage"
                    className="font-[500] text-[14px] text-black block mb-[5px]"
                  >
                    Avatar
                  </label>
                  {/* <FilePond labelIdle="+" name="avatar" acceptedFileTypes={['image/*']} files={avatars} onupdatefiles={setAvatars}/> */}
                  <UploadFilePond 
                    files={avatars} 
                    setFiles={setAvatars} 
                    name="avatar" 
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
                    defaultValue={infoUser.email}
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="">
                  <label
                    htmlFor="phone"
                    className="font-[500] text-[14px] text-black block mb-[5px]"
                  >
                    Số điện thoại
                  </label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    defaultValue={infoUser.phone}
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] justify-self-start px-[20px] cursor-pointer">
                    Cập nhật
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>)}
      {/* hết thông tin cá nhân */}
    </>
  )
}