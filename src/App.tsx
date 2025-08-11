import { ToastContainer } from "react-toastify";
import { ColorList } from "./components/color-list";
import { Form } from "./components/form";
import { CONTENT } from "./constants";
import { useColors } from "./hooks";

export const App = () => {
  const { colors, handleSubmit } = useColors();

  return (
    <main>
      <section className="container">
        <h4>{CONTENT.title}</h4>
        <Form onSubmit={handleSubmit} />
      </section>
      <section>
        <ColorList colors={colors} />
        <ToastContainer position="top-right" />
      </section>
    </main>
  );
};
