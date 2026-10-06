import { Toaster } from "sonner";

export default function CustomToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex px-6 py-3 gap-2 items-center justify-center w-70 bg-white rounded-2xl border border-accent text-text shadow-lg",
          icon: "relative flex size-4 items-center shrink-0",
          title: "text-sm font-semibold",
          description: "text-xs",
          content: "flex-1",
          error: "[&_[data-icon]]:text-red-500",
          success: "[&_[data-icon]]:text-green-500",
          info: "[&_[data-icon]]:text-blue-500",
        },
      }}
    />
  );
}
