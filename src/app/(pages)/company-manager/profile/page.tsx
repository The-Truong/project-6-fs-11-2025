"use client"
import { useAuth } from "@/hooks/useAuth";
import JustValidate from "just-validate";
import { useEffect, useState } from "react"
import { toast } from "sonner";
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";

export default function Page () {
  const { infoCompany } = useAuth();
  const [logos, setLogos] = useState<any>([]);
  const [isValid, setIsValid] = useState(false);
  const [cityList, setCityList] = useState<any>([]);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/city/list`)
    .then(res => res.json())
    .then(data => {
      if(data.code == "success") {
        setCityList(data.cityList);
      }
    })
  },[])

  useEffect(() => {
    if(infoCompany) {
      // hiển thị avatar mặc định
      if(infoCompany.logo) {
        setLogos([
          {
          source: infoCompany.logo,
          }
        ])
      }

      // validate dữ liệu
      const validator = new JustValidate('#profileForm');

      validator
        .addField('#companyName', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập họ tên!',
          },
          {
            rule: 'maxLength',
            value: 200,
            errorMessage: 'Họ tên không được vượt quá 200 ký tự!',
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
    
  },[infoCompany])
  
  const handleSubmit = (event: any) => {
    event.preventDefault(); // ngăn chặn hành vi load lại trang
    if(isValid) {
      const companyName = event.target.companyName.value;
      const logo = logos.length > 0 ? logos[0].file : null;
      const city = event.target.city.value;
      const address = event.target.address.value;
      const companyModel = event.target.companyModel.value;
      const companyEmployees = event.target.companyEmployees.value;
      const workingTime = event.target.workingTime.value;
      const workOverTime = event.target.workOverTime.value;
      const email = event.target.email.value;
      const phone = event.target.phone.value;
      const description = event.target.description.value;
      
      // tạo formdata
      const formData = new FormData();
      formData.append("companyName", companyName);
      formData.append("logo", logo);
      formData.append("city", city);
      formData.append("address", address);
      formData.append("companyModel", companyModel);
      formData.append("companyEmployees", companyEmployees);
      formData.append("workingTime", workingTime);
      formData.append("workOverTime", workOverTime);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("description", description);

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/profile`, {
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
      {/* thông tin công ty */}
      {infoCompany && (<>
      <div className="py-[60px]">
        <div className="contain">
          <div className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h1 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
              Thông tin công ty
            </h1>
            <form
              id="profileForm"
              onSubmit={handleSubmit}
              className="grid sm:grid-cols-2 gap-y-[15px] gap-x-[20px]"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="companyName"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Tên công ty *
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  defaultValue={infoCompany.companyName}
                  autoComplete="username"
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="fileImage"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Logo
                </label>
                <UploadFilePond 
                    files={logos} 
                    setFiles={setLogos} 
                    name="logo" 
                  />
              </div>
              <div className="">
                <label
                  htmlFor="city"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Thành phố
                </label>
                {cityList.length > 0 && (
                  <select
                    name="city"
                    id="city"
                    defaultValue={infoCompany.city}
                    className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  >
                    {cityList.map((item: any) => (
                      <option key={item._id} value={item._id}>{item.name}</option>
                    ))}
                  </select>
                )}
              </div>
              <div className="">
                <label
                  htmlFor="address"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Địa chỉ
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  defaultValue={infoCompany.address}
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="companyModel"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mô hình công ty
                </label>
                <input
                  type="text"
                  id="companyModel"
                  name="companyModel"
                  defaultValue={infoCompany.companyModel}
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="companyEmployees"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Quy mô công ty
                </label>
                <input
                  type="text"
                  id="companyEmployees"
                  name="companyEmployees"
                  defaultValue={infoCompany.companyEmployees}
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="workingTime"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Thời gian làm việc
                </label>
                <input
                  type="text"
                  id="workingTime"
                  name="workingTime"
                  defaultValue={infoCompany.workingTime}
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label
                  htmlFor="workOverTime"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Làm việc ngoài giờ
                </label>
                <input
                  type="text"
                  id="workOverTime"
                  name="workOverTime"
                  defaultValue={infoCompany.workOverTime}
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
                  defaultValue={infoCompany.email}
                  autoComplete="email"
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
                  defaultValue={infoCompany.phone}
                  className="w-full h-[46px] px-[20px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="font-[500] text-[14px] text-black block mb-[5px]"
                >
                  Mô tả chi tiết
                </label>
                <textarea
                  id="description"
                  name="description"
                  className="w-full h-[350px] px-[20px] py-[14px] bg-white border-[1px] border-[#DEDEDE] rounded-[4px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.description}
                />
              </div>
              <div className="sm:col-span-2">
                <button className="bg-[#0088FF] rounded-[4px] inline-flex items-center justify-center font-[700] text-[16px] text-white h-[48px] px-[20px]">
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      </>)}
      {/* hết thông tin công ty */}
    </>
  )
}