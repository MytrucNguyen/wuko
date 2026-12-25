"use client";

import { useState } from "react";

import { FileUpload } from "@/registry/default/ui/file-upload";

export function FileUploadExample() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <FileUpload
      className="max-w-sm"
      aria-label="Attachments"
      multiple
      value={files}
      onValueChange={setFiles}
      hint="PNG or PDF, up to 10 MB each"
    />
  );
}
