import { Editor } from "@tinymce/tinymce-react"

export const EditorMCE = (props : {
  value?: string,
  editorRef: any,
  id?: string,
}) => {

  const { value = "", editorRef, id = "" } = props;
  return (
    <>
      <Editor
        id={id}
        apiKey={process.env.NEXT_PUBLIC_API_TINY}
        init={{
          plugins: ["anchor", "link", "charmap", "code", "codesample", "emoticons", "image", "insertdatetime", "lists", "advlist", "fullscreen", "media", "preview", "quickbars", "searchreplace", "table", "wordcount"],
          toolbar: 'undo redo | styles | bold italic underline strikethrough | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media fullscreen preview searchreplace | table tabledelete | tableprops tablerowprops tablecellprops | tableinsertrowbefore tableinsertrowafter tabledeleterow | tableinsertcolbefore tableinsertcolafter tabledeletecol',
          quickbars_selection_toolbar: 'bold italic underline | blocks | bullist numlist | blockquote quicklink',
          height: 500
        }}
        onInit={ (_evt, editor) => editorRef.current = editor }
        initialValue={value}
      />
    </>
  )
}