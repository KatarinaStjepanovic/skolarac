import React from "react";

function Radio(props) {
  const { label, name, handleChange } = props;
  return (
    <div className="">
      <input
        type="radio"
        id={label}
        name={name}
        value={label}
        className="mr-2 accent-(--main-blue)"
        onChange={(e) => handleChange(e)}
      />
      <label htmlFor={label}>{label}</label>
    </div>
  );
}

export default Radio;
