import { v4 } from "uuid";
import Values from "values.js";
import { SingleColor } from "./single-color";

type ColorListProps = {
  colors: Values[];
};

export const ColorList = ({ colors }: ColorListProps) => {
  return (
    <section className="colors">
      {colors.map((color, index) => (
        <SingleColor key={v4()} color={color} index={index} />
      ))}
    </section>
  );
};
