import React from "react";
import "./FormButton.css";

export default function FormButton({ text }) {
  return (
    <button type="submit" className="btn btn-pink w-100">
      {text}
    </button>
  );
}
