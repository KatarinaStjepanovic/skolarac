import React, { useContext } from "react";
import Radio from "./Radio";
import { UserContext } from "../Context/UserContext";

function RadioButtonInput({
  header,
  values,
  other,
  otherText,
  name,
  setIsRequired,
  section,
}) {
  const { setUser } = useContext(UserContext);

  const checked = (e) => {
    let isChecked = e.target.checked;
    setIsRequired((prev) => !prev);
    const radioDiv = document.getElementById("radioDiv");
    radioDiv.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.checked = isChecked ? false : true;
      radio.disabled = !isChecked ? false : true;
    });

    isChecked &&
      setUser((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [name]: "",
        },
      }));
  };

  const handleChange = (e) => {
    const { name } = e.target;
    const label = e.target.labels[0].innerText;
    setUser((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: label,
      },
    }));
  };

  return (
    <div>
      <div className="font-bold">{header}</div>
      <hr className="w-[60%] mt-1 border-1" />
      <div className="mt-2" id="radioDiv">
        {values.map((radio, ind) => {
          return (
            <Radio
              key={ind}
              label={values[ind]}
              name={name}
              handleChange={handleChange}
            />
          );
        })}
      </div>
      <div className="mt-2 flex flex-col gap-1 relative">
        <div>
          <input
            type="checkbox"
            id="other"
            className="accent-(--main-blue) mr-2"
            onChange={(e) => checked(e)}
          />
          <label htmlFor="other">
            <b>{other}</b>
          </label>
        </div>
        <div className="text-xs w-[220%] ml-5 opacity-50 absolute top-[100%]">
          {otherText}
        </div>
      </div>
    </div>
  );
}

export default RadioButtonInput;
