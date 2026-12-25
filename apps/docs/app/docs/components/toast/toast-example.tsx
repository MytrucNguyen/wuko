"use client";

import { Button } from "@/registry/default/ui/button";
import { Toaster, toast } from "@/registry/default/ui/toast";

export function ToastExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() => toast.success("Changes saved")}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Could not save", {
            description: "Check your connection and try again.",
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Project archived", {
            action: { label: "Undo", onClick: () => toast("Restored") },
          })
        }
      >
        With action
      </Button>
      <Toaster />
    </div>
  );
}
