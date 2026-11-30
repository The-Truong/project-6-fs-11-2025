"use client"

import { FilePond, registerPlugin } from 'react-filepond';
import 'filepond/dist/filepond.min.css';
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type';
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';

// Đăng ký plugin (chỉ cần gọi ở file component này)
registerPlugin(FilePondPluginFileValidateType, FilePondPluginImagePreview);

interface UploadFilePondProps {
  files: any[];
  setFiles: (files: any[]) => void;
  name?: string;
  labelIdle?: string;
  acceptedFileTypes?: string[];
  allowMultiple?: boolean; // Thêm prop allowMultiple
  maxFiles?: number | null; // Thêm prop maxFiles
  className?: string;
  allowReorder?: boolean;
  require?: boolean;
}

export const UploadFilePond = (props : UploadFilePondProps) => {
  const {
    files,
    setFiles,
    name = "avatar",
    labelIdle = "+",
    acceptedFileTypes = ['image/*'],
    allowMultiple = false, // Mặc định không cho phép chọn nhiều file
    maxFiles = null, // Giới hạn số lượng file tối đa
    className = "",
    allowReorder = false, // Mặc định không cho phép sắp xếp lại file
    require = false
  } = props;
  return (
    <FilePond
      files={files}
      onupdatefiles={setFiles}
      allowMultiple={allowMultiple} // Chỉnh true nếu muốn chọn nhiều file
      name={name}
      labelIdle={labelIdle}
      acceptedFileTypes={acceptedFileTypes}
      maxFiles={maxFiles}
      className={className}
      allowReorder={allowReorder}
      required={require}
    />
  );
}