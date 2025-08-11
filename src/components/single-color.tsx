import Values from "values.js";
import { saveToClipboard } from "../utils";

type SingleColorProps = {
  color: Values;
  index: number;
};

export const SingleColor = ({ color, index }: SingleColorProps) => {
  const hex = color.hexString();

  return (
    <article
      className={index > 10 ? "color color-light" : "color"}
      style={{ backgroundColor: hex }}
      onClick={() => saveToClipboard(hex)}
    >
      <p className="percent-value">{color.weight}%</p>
      <p className="color-value">{hex}</p>
    </article>
  );
};
