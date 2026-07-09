import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function FormButton({ type, validateForm, setPage }) {
  const handleClick = () => {
    if (!validateForm() && type === "next") {
      alert("Forma nije ispravno popunjena!");
    } else {
      if (type == "next") setPage((prev) => prev + 1);
      else setPage((prev) => prev - 1);
    }
  };

  return (
    <div className={`flex flex-col items-center gap-1`}>
      <div className="opacity-20 text-xs">
        {type == "next" ? "Sledeće" : type == "prev" ? "Nazad" : "Završi"}
      </div>
      <div
        className={`formButton bg-(--main-blue)  cursor-pointer rounded-full flex items-center justify-center h-10 w-10 ${type == "prev" && " rotate-[-180deg]"} `}
        onClick={handleClick}
      >
        <FontAwesomeIcon icon={faArrowRight} className="text-white" />
      </div>
    </div>
  );
}

export default FormButton;
