import React from "react";
import "./FormCheckbox.css";

export default function FormCheckbox({ label, name, checked, onChange }) {
  return (
    <div className="form-check mb-3">
      <input
        className="form-check-input"
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <label className="form-check-label">{label}</label>
    </div>
  );
}
