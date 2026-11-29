"use client"
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";
import JustValidate from "just-validate";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const ApplyForm = (props : {
  id: string
}) => {
  const { id } = props;
  const [fileCVs, setFileCVs] = useState<any>([]);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const validator = new JustValidate('#ApplyForm');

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
      .addField('#phone', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mật khẩu!',
        },
        {
          rule: 'customRegexp',
          value: /^(?:(?:\+84|84|0)(?:3[2-9]|5[25689]|7[06789]|8[1-9]|9[0-46-9]))\d{7}$/,
          errorMessage: 'Hãy nhập chuẩn định dạng số điện thoại',
        },
      ])
      .onFail(() => {
        setIsValid(false);
      })
      .onSuccess(() => {
        setIsValid(true);
      })
  }, []);

  const handleSubmit = (event: any) => {
    event.preventDefault(); // ngăn chặn hành vi load lại trang
    if(isValid) {
      const fullName = event.target.fullName.value;
      const email = event.target.email.value;
      const phone = event.target.phone.value;
      const fileCV = fileCVs.length > 0 ? fileCVs[0].file : null;
      
      if(!fileCVs || fileCVs.length === 0) {
        toast.error("Vui lòng tải lên cv dạng PDF!");
        return;
      }

      // tạo formdata
      const formData = new FormData();
      formData.append("jobId", id);
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("fileCV", fileCV);

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply`, {
        method: "POST",
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          toast.success(data.message);
          event.target.reset();
          setFileCVs([]);
        }
      })
    }
  }

  return (
    <>
      <form id="ApplyForm" onSubmit={handleSubmit} className="grid gap-[15px]">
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
            className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
          />
        </div>
        <div className="">
          <label
            htmlFor="phone"
            className="font-[500] text-[14px] text-black block mb-[5px]"
          >
            Số điện thoại *
          </label>
          <input
            type="text"
            id="phone"
            name="phone"
            className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
          />
        </div>
        <div className="">
          <label
            htmlFor="fileCV"
            className="font-[500] text-[14px] text-black block mb-[5px]"
          >
            File CV dạng PDF *
          </label>
          <UploadFilePond 
            files={fileCVs} 
            setFiles={setFileCVs} 
            name="fileCVs" 
            acceptedFileTypes={["application/pdf"]}
            require={true}
          />
        </div>
        <button className="bg-[#0088FF] rounded-[4px] flex items-center justify-center font-[700] text-[16px] text-white h-[48px] mb-[20px]">
          Gửi CV ứng tuyển
        </button>
      </form>
    </>
  )
}