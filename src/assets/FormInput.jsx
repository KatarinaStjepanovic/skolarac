import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function FormInput(props) {
  const { label, icon, content, ...inputProps } = props;
  const [showPassord, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col gap-2 relative">
      <div className="flex items-center justify-left gap-2">
        <label className="font-bold">{label}</label>
        <div className="flex items-center justify-center">
          <FontAwesomeIcon icon={icon} />
        </div>
      </div>
      <input
        className="form-input border border-2 p-3.5 w-full rounded-full pl-10 pr-20 "
        {...inputProps}
        type={
          props.type === "password"
            ? showPassord
              ? "text"
              : "password"
            : props.type
        }
      />
      {props.type == "password" && (
        <div className="cursor-pointer text-right pr-10 absolute right-0 top-12">
          <FontAwesomeIcon
            onClick={() => {
              setShowPassword((prev) => !prev);
            }}
            icon={showPassord ? faEye : faEyeSlash}
          />
        </div>
      )}
      <div className="opacity-20 pl-5 text-s">{content}</div>
    </div>
  );
}

export default FormInput;
