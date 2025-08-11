import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "react-toastify";
import Values from "values.js";
import { CONTENT, DEFAULT_COLOR, TOAST_MESSAGES } from "../constants";

export const useColors = () => {
  const [colors, setColors] = useState(new Values(DEFAULT_COLOR).all(10));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const color = formData.get(CONTENT.inputName) as string;
    if (!color) return;
    try {
      const newColors = new Values(color).all(10);
      setColors(newColors);
      toast.success(TOAST_MESSAGES.addedSuccess);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error(TOAST_MESSAGES.unknownError);
      }
    }
  };

  return { colors, handleSubmit };
};

type EventType = ChangeEvent<HTMLInputElement>;

export const useInputs = () => {
  const [color, setColor] = useState("");
  const inputs = [
    {
      type: "color",
      value: color,
      onChange: (e: EventType) => setColor(e.target.value),
    },
    {
      type: "text",
      name: CONTENT.inputName,
      value: color,
      placeholder: DEFAULT_COLOR,
      onChange: (e: EventType) => setColor(e.target.value),
      style: { borderColor: color || DEFAULT_COLOR },
    },
  ];
  return { inputs };
};
