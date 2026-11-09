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
}

export const UploadFilePond = (props : UploadFilePondProps) => {
  const {
    files,
    setFiles,
    name = "avatar",
    labelIdle = "+",
    acceptedFileTypes = ['image/*']
  } = props;
  return (
    <FilePond
      files={files}
      onupdatefiles={setFiles}
      allowMultiple={false} // Chỉnh true nếu muốn chọn nhiều file
      name={name}
      labelIdle={labelIdle}
      acceptedFileTypes={acceptedFileTypes}
    />
  );
}