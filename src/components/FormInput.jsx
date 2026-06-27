import React, { useContext, useState } from "react";
import { UserContext } from "../assets/UserContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function FormInput(props) {
  const { label, icon, content, inputRef, focusInput, ...inputProps } = props;
  const { user, setUser } = useContext(UserContext);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { value, name } = e.target;

    setUser((prev) => ({ ...prev, [name]: value }));

    const hasNumber = /\d/.test(value);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    let isInvalid = false;

    if (value.trim() === "") {
      isInvalid = true;
    }
    else if (
      props.type === "password" &&
      (!hasNumber || value.trim().length < 8)
    ) {
      isInvalid = true;
    }
    else if (props.type === "email" && !emailRegex.test(value) && value.length > 6) {
      isInvalid = true;
    }

    if (isInvalid) {
      e.target.classList.add("errorClass");
    } else {
      e.target.classList.remove("errorClass");
    }
  };

  return (
    <div className="flex flex-col gap-2 relative">
      <div className="flex items-center justify-left gap-2">
        <label className="font-bold">{label}</label>
        <div className="flex items-center justify-center">
          <FontAwesomeIcon icon={icon} />
        </div>
      </div>
      <input
        onChange={(e) => handleChange(e)}
        value={user?.[props.name] || ""}
        className="form-input border border-2 p-3.5 w-full rounded-full pl-10 pr-20 "
        ref={inputRef}
        onKeyUp={(e) => focusInput(e, props.id)}
        {...inputProps}
        type={
          props.type === "password"
            ? showPassword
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
            icon={showPassword ? faEyeSlash : faEye}
          />
        </div>
      )}
      <div className="opacity-20 pl-5 text-xs">{content}</div>
    </div>
  );
}

export default FormInput;
