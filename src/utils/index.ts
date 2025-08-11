import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "../constants";

export const saveToClipboard = async (hex: string) => {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(hex);
      toast.success(TOAST_MESSAGES.copiedSuccess);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error(TOAST_MESSAGES.copyError);
      }
    }
  } else {
    toast.error(TOAST_MESSAGES.unsupported);
  }
};
