import React, { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";

//validacija datuma, useContext i validacija forme

function DateOfBirthInput() {
  const [dob, setDob] = useState({ month: "", day: "", year: "" });
  const inputClass =
    "border-2 border-(--main-blue) rounded-full p-2 text-center w-20";

    const dayRef = useRef(null)
    const yearRef = useRef(null)

    const handleChange = (e, nextRef, maxLength, maxNum) => {
       const {value, name} = e.target;

       const cleanValue = value.replace(/\D/g, "");
       const truncatedValue = cleanValue.slice(0, maxLength);
       
     setDob(prev => ({...prev, [name]: truncatedValue}))

    //  if( truncatedValue.length == maxLength && truncatedValue > maxNum)

     if(nextRef && truncatedValue.length == maxLength && nextRef.current){
         nextRef.current.focus()
     }
    }


  return (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-left gap-2 ">
        <label className="font-bold">Datum rođenja</label>
        <div>
          <FontAwesomeIcon icon={faCalendar} />
        </div>
      </div>
      <div className="flex gap-2 ">
        <input
          placeholder="mm"
          name="month"
          className={inputClass}
          inputMode="numeric"
          value={dob.month}
          onChange={(e) => handleChange(e, dayRef, 2, 31)}
        />
        <input
        ref={dayRef}
          placeholder="dd"
          name="day"
          className={inputClass}
          inputMode="numeric"
          value={dob.day}
          onChange={(e) => handleChange(e, yearRef, 2, 12)}
        />
        <input
        ref={yearRef}
          placeholder="yyyy"
          name="year"
          className={`${inputClass} w-25`}
          inputMode="numeric"
          value={dob.year}
          onChange={(e) => handleChange(e, null, 4, 2026)}
        />
      </div>
    </div>
  );
}

export default DateOfBirthInput;
