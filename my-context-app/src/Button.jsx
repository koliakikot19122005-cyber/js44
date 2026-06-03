import { useState } from "react";

function Button({ text = "Hello", color = "red", onClick, type = "button" }) {
  const colors = ["green", "purple", "yellow", "blue"];

  const [bgcolor, setBgColor] = useState(color);

  function handleClick() {
    const currentIndex = colors.indexOf(bgcolor);
    const next = (currentIndex + 1) % colors.length;
    setBgColor(colors[next]);

    if (onClick) {
      onClick();
    }
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      style={{ backgroundColor: bgcolor, color: "white" }}
    >
      {text}
    </button>
  );
}

export default Button;