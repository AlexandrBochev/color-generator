import { FormHTMLAttributes, useState } from "react";
import { CONTENT, DEFAULT_COLOR } from "../constants";
import { useInputs } from "../hooks";

type FormProps = FormHTMLAttributes<HTMLFormElement>;

export const Form = ({ ...props }: FormProps) => {
  const { inputs } = useInputs();

  return (
    <form {...props} className="color-form">
      {inputs.map((input) => <input key={input.type} {...input} />)}
      <button
        type="submit" className="btn"
        style={{ backgroundColor: inputs[1].value || DEFAULT_COLOR }}
      >
        {CONTENT.button}
      </button>
    </form>
  );
};
