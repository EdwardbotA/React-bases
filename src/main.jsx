import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

export const App = () => {
  return <h1>React is fun!</h1>;
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
