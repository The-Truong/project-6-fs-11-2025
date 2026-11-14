"use client"
import { EditorMCE } from "@/app/components/editor/EditorMCE";
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";
import JustValidate from "just-validate";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";


export default function Page () {
  const editorRef = useRef<any>(null);
  const [isValid, setIsValid] = useState(false);
  const [images, setImages] = useState<any>([]);
  
  useEffect(() => {
    // validate dữ liệu
    const validator = new JustValidate('#jobCreateForm');

    validator
      .addField('#title', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập tên công việc!',
        },
        {
          rule: 'maxLength',
          value: 500,
          errorMessage: 'Tên công việc không được vượt quá 500 ký tự!',
        },
      ])
      .addField('#salaryMin', [
        {
          rule: 'minNumber',
          value: 0,
          errorMessage: 'Vui lòng nhập mức lương tối thiểu hợp lệ!',
        },
      ])
      .addField('#salaryMax', [
        {
          rule: 'minNumber',
          value: 0,
          errorMessage: 'Vui lòng nhập mức lương tối đa hợp lệ!',
        },
      ])
      .onFail(() => {
        setIsValid(false);
      })
      .onSuccess(() => {
        setIsValid(true);
      })
  },[])

  const handleSubmit = (event: any) => {
    event.preventDefault(); // ngăn chặn hành vi load lại trang
    if(isValid) {
      const title = event.target.title.value;
      let salaryMin = event.target.salaryMin.value;
      if(salaryMin) {
        salaryMin = parseInt(salaryMin);
      }else {
        salaryMin = 0;
      }
      let salaryMax = event.target.salaryMax.value;
      if(salaryMax) {
        salaryMax = parseInt(salaryMax);
      }else {
        salaryMax = 0;
      }
      const position = event.target.position.value;
      const workingForm = event.target.workingForm.value;
      const technologys = event.target.technologys.value;
      const description = editorRef.current ? editorRef.current.getContent() : '';

      // tạo formdata
      const formData = new FormData();
      formData.append("title", title);
      formData.append("salaryMin", salaryMin.toString());
      formData.append("salaryMax", salaryMax.toString());
      formData.append("position", position);
      formData.append("workingForm", workingForm);
      formData.append("technologys", technologys);
      formData.append("description", description);
      for (const item of images) {
        formData.append("images", item.file);
      }

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/create`, {
        method: "POST",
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
          // xóa dữ liệu trong form
          event.target.reset();
          setImages([]);
        }
      })
    }
  }

  return (
    <>
      {/* thêm mới công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex items-center justify-between flex-wrap gap-y-[20px] mb-[20px]">
              <h1 className="sm:w-auto w-full font-[700] text-[20px] text-[#000000]">
                Thêm mới công việc
              </h1>
              <Link
                href="/company-manage/job/list"
                className="font-[400] text-[14px] text-[#0088FF] underline"
              >
                Quay lại danh sách
              </Link>
            </div>
            <form
              id="jobCreateForm"
              onSubmit={handleSubmit}
              className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="title"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Tên công việc *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="salaryMin"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mức lương tối thiểu ($)
                </label>
                <input
                  type="number"
                  id="salaryMin"
                  name="salaryMin"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="salaryMax"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mức lương tối đa ($)
                </label>
                <input
                  type="number"
                  id="salaryMax"
                  name="salaryMax"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="position"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Cấp bậc
                </label>
                <select
                  name="position"
                  id="position"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                >
                  <option value="intern">Intern</option>
                  <option value="fresher">Fresher</option>
                  <option value="junior">Junior</option>
                  <option value="middle">Middle</option>
                  <option value="senior">Senior</option>
                  <option value="manager">Manager</option>
                </select>
              </div>
              <div className="">
                <label
                  htmlFor="workingForm"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Hình thức làm việc
                </label>
                <select
                  name="workingForm"
                  id="workingForm"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                >
                  <option value="">Hình thức làm việc</option>
                  <option value="office">Tại văn phòng</option>
                  <option value="remote">Làm từ xa</option>
                  <option value="flexible">Linh hoạt</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="technologys"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Các công nghệ
                </label>
                <input
                  type="text"
                  id="technologys"
                  name="technologys"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="fileImage"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Danh sách ảnh
                </label>
                <UploadFilePond 
                  files={images} 
                  setFiles={setImages} 
                  name="images" 
                  allowMultiple={true}
                  maxFiles={3}
                  className="upload-multi"
                  allowReorder={true}
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mô tả chi tiết
                </label>
                <EditorMCE editorRef={editorRef} id="description" />
              </div>
              <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] justify-self-start px-[20px] cursor-pointer">
                Tạo mới
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* hết thêm mới công việc */}
    </>
  )
}