import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const Pagination = (props: {
  pagination: any,
  page?: string
}) => {
  const { pagination, page } = props;
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const handlePagination = (event: any) => {
    const value = event.target.value;
    
    // Tạo bản sao của search params hiện tại trên URL
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    // Nếu chọn trang 1 hoặc không có giá trị thì xóa param 'page' cho gọn URL, ngược lại thì set giá trị mới
    if (!value || value === '1') {
      current.delete('page');
    } else {
      current.set('page', value);
    }

    const search = current.toString();
    const query = search ? `?${search}` : '';

    // Điều hướng đến URL mới
    router.push(`${pathname}${query}`);
  }
  return (
    <>
      {pagination && (
        <div className="mt-[30px]">
          <select
            onChange={handlePagination}
            defaultValue={page}
            className="bg-white border-[1px] border-[#DEDEDE] rounded-[8px] py-[12px] px-[18px] font-[400] text-[16px] text-[#414042]"
          >
            {Array(pagination.totalPage).fill("").map((item, index) => (
              <option value={index+1} key={index+1}>Trang {index+1}</option>
            ))}
          </select>
        </div>
      )}
    </>
  )
}