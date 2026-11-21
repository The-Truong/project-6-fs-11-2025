"use client"
import { EditorMCE } from "@/app/components/editor/EditorMCE";
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";
import JustValidate from "just-validate";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { positionList, workingFormList } from "@/config/variable";

export const JobEditForm = (props: {
  id: string,
}) => {
  const { id } = props;
  const editorRef = useRef<any>(null);
  const [isValid, setIsValid] = useState(false);
  const [images, setImages] = useState<any>([]);
  const [jobDetail, setJobDetail] = useState<any>(null);
  
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/detail/${id}`, {
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          setJobDetail(data.jobDetail);
        }
      })
  },[id])

  useEffect(() => {
    if(jobDetail) {
      // hiển thị ảnh mặc định
      if(jobDetail.images && jobDetail.images.length > 0){
        const imagesDefault = jobDetail.images.map((item: string) => {
          return {
            source: item
          }
        });
        setImages(imagesDefault);
      }

      // validate dữ liệu
      const validator = new JustValidate('#jobEditForm');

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
    }
  },[jobDetail])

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

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/edit/${id}`, {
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
      {jobDetail && (<>
        <form
          id="jobEditForm"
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
              defaultValue={jobDetail.title}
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
              defaultValue={jobDetail.salaryMin}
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
              defaultValue={jobDetail.salaryMax}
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
              defaultValue={jobDetail.position}
              className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
            >
              {positionList.map((item, index) => (
                <option value={item.value} key={index}>{item.label}</option>
              ))}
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
              defaultValue={jobDetail.workingForm}
              className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
            >
              {workingFormList.map((item, index) => (
                <option value={item.value} key={index}>{item.label}</option>
              ))}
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
              defaultValue={jobDetail.technologys.join(", ")}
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
            <EditorMCE editorRef={editorRef} id="description" value={jobDetail.description}/>
          </div>
          <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] justify-self-start px-[20px] cursor-pointer">
            Cập nhật
          </button>
        </form>
      </>)}
    </>
  )
}