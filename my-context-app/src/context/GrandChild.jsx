import { useContext } from "react";
import { AppContext } from "./AppContext";

function GrandChild() {
  const { user, theme } = useContext(AppContext);

  return (
    <div>
      <h4>GrandChild Component</h4>
      <p>Користувач: {user}</p>
      <p>Тема: {theme}</p>
    </div>
  );
}

export default GrandChild;