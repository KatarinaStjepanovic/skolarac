import React, { useContext, useState } from "react";
import { UserContext } from "../assets/UserContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function FormInput(props) {
  const { label, icon, content,inputRef,focusInput, ...inputProps } = props;
  const {user, setUser} = useContext(UserContext)
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const {value, name}= e.target;
    setUser((prev) => ({...prev, [name]: value}))
  }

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
            icon={showPassword ? faEye : faEyeSlash}
          />
        </div>
      )}
      <div className="opacity-20 pl-5 text-xs">{content}</div>
    </div>
  );
}

export default FormInput;
