import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { handleChange } from "../functions/handleChange";

function FormInput(props) {
  const {
    label,
    icon,
    content,
    inputRef,
    focusInput,
    inputArrayRefs,
    required,
    page,
    section,
    ...inputProps
  } = props;
  const { user, setUser } = useContext(UserContext);
  const [showPassword, setShowPassword] = useState(false);

  const setClasses = (e) => {
    const hasNumber = /\d/.test(value);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    let isInvalid = false;

    if (value.trim() === "") {
      isInvalid = true;
    } else if (
      props.type === "password" &&
      (!hasNumber || value.trim().length < 8)
    ) {
      isInvalid = true;
    } else if (props.type === "email" && !emailRegex.test(value)) {
      isInvalid = true;
    }

    if (!required && required != undefined) isInvalid = false;

    if (isInvalid) {
      e.target.classList.add("errorClass");
    } else {
      e.target.classList.remove("errorClass");
    }
  };

  const handleInputChange = (e) => {
    handleChange(e, setUser, section);
    setClasses(e)
  };

  return (
    <div className="flex flex-col gap-2 relative">
      <label
        htmlFor={inputProps.name}
        className="label font-bold flex items-center justify-left gap-2"
      >
        <div>{label}</div>
        <div className="flex items-center justify-center">
          <FontAwesomeIcon icon={icon} />
        </div>
      </label>

      <input
        onChange={(e) =>handleInputChange(e)}
        value={user?.[section][props.name] || ""}
        className={`form-input border border-2 p-3.5 w-full rounded-full px-10 ${props.type == "password" && "pr-20"} `}
        ref={inputRef}
        onKeyUp={(e) => focusInput && focusInput(e, props.id, inputArrayRefs)}
        {...inputProps}
        id={inputProps.name}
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
