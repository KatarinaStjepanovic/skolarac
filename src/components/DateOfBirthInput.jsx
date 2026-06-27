import React, { useState, useRef, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import { UserContext } from "../assets/UserContext";

//  validacija forme

const dobFields = [
  { id: 0, name: "month", placeholder: "mm", maxLength: 2 },
  { id: 1, name: "day", placeholder: "dd", maxLength: 2 },
  { id: 2, name: "year", placeholder: "yyyy", maxLength: 4 },
];

function DateOfBirthInput() {
  const [dob, setDob] = useState({ month: "", day: "", year: "" });
  const inputClass = `border-2  rounded-full p-2 text-center w-20`;
  const { setUser } = useContext(UserContext);
  const inputRefs = useRef([]);

  const checkDate = (updatedDob) => {
    const { month, year, day } = updatedDob;

    const date = new Date(Number(year), Number(month) - 1, Number(day));
    const now = new Date();
    const old = new Date(1950, 0, 1);

    let isValid =
      date.getFullYear() === Number(year) &&
      date.getMonth() === Number(month) - 1 &&
      date.getDate() === Number(day);

    if (now < date || date < old) isValid = false;

    inputRefs.current.forEach((ref) => {
      if (ref) {
        if (!isValid) {
          ref.classList.add("errorClass");
        } else {
          ref.classList.remove("errorClass");
        }
      }
    });

    return isValid;
  };

  const handleChange = (e, index, maxLength) => {
    const { value, name } = e.target;

    const cleanValue = value.replace(/\D/g, "");
    const truncatedValue = cleanValue.slice(0, maxLength);

    const updatedDob = { ...dob, [name]: truncatedValue };
    setDob(updatedDob);

    const nextRef = inputRefs.current[index + 1];

    setDob((prev) => ({ ...prev, [name]: truncatedValue }));

    if (nextRef && truncatedValue.length === maxLength) {
      nextRef.focus();
    }

    if (index == 2 && truncatedValue.length == maxLength) {
      const { month, year, day } = updatedDob;
      const date = new Date(Number(year), Number(month) - 1, Number(day));
      
      if (checkDate(updatedDob)) {
        setUser((prev) => ({
          ...prev,
          ["birthdate"]: date.toLocaleDateString(),
        }));
      }
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-left gap-2 ">
        <label className="font-bold">Datum rođenja</label>
        <div>
          <FontAwesomeIcon icon={faCalendar} />
        </div>
      </div>
      <div className="flex gap-2 ">
        {dobFields.map((input) => {
          return (
            <input
              key={input.id}
              name={input.name}
              placeholder={input.placeholder}
              onChange={(e) => handleChange(e, input.id, input.maxLength)}
              className={inputClass}
              ref={(el) => (inputRefs.current[input.id] = el)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default DateOfBirthInput;
