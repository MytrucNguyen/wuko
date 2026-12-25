"use client";

import * as React from "react";
import { Upload, X } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface FileUploadProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "value" | "onChange"
  > {
  /** The selected files. Controlled. */
  value: File[];
  onValueChange: (files: File[]) => void;
  /** Main line of the drop zone. */
  label?: string;
  /** Second line: accepted types, size limit. */
  hint?: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// A drop zone with a file list. The zone is a <label> around a real file
// input, so click, keyboard and screen readers all use the native control;
// drag and drop is an extra on top. It does not upload anything: read the
// files from onValueChange and send them yourself.
export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      value,
      onValueChange,
      label = "Drop files here or click to browse",
      hint,
      multiple,
      disabled,
      className,
      ...props
    },
    ref,
  ) => {
    const [dragging, setDragging] = React.useState(false);

    function addFiles(list: FileList | null) {
      if (!list || list.length === 0) return;
      const incoming = Array.from(list);
      onValueChange(multiple ? [...value, ...incoming] : incoming.slice(0, 1));
    }

    return (
      <div className={cn("flex w-full flex-col gap-2", className)}>
        <label
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            if (!disabled) addFiles(event.dataTransfer.files);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-wuko-text-muted bg-wuko-card/40 px-6 py-8 text-center transition-colors",
            "hover:border-wuko-accent has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wuko-accent",
            dragging && "border-wuko-accent bg-wuko-accent/10",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          <Upload aria-hidden="true" className="mb-1 size-5 text-wuko-text-muted" />
          <span className="text-sm font-medium text-wuko-heading">{label}</span>
          {hint && <span className="text-[12px] text-wuko-text-muted">{hint}</span>}
          <input
            ref={ref}
            type="file"
            multiple={multiple}
            disabled={disabled}
            className="sr-only"
            onChange={(event) => {
              addFiles(event.target.files);
              // Reset so choosing the same file again still fires onChange.
              event.target.value = "";
            }}
            {...props}
          />
        </label>
        {value.length > 0 && (
          <ul className="flex flex-col gap-1.5">
            {value.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center gap-3 rounded-md border border-wuko-border bg-wuko-card px-3 py-2 text-sm"
              >
                <span className="min-w-0 flex-1 truncate text-wuko-heading">
                  {file.name}
                </span>
                <span className="shrink-0 text-[12px] text-wuko-text-muted">
                  {formatSize(file.size)}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    onValueChange(value.filter((_, i) => i !== index))
                  }
                  className="shrink-0 rounded text-wuko-text-muted transition-colors hover:text-wuko-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);
FileUpload.displayName = "FileUpload";
