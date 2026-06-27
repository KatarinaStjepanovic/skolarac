import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function FormButton({ type, setPage, validateForm, canClick }) {

  return (
    <div
      className={`flex flex-col items-center gap-1`}
    >
      <div className="opacity-20 text-xs">
        {type == "next" ? "Sledeće" : type == "prev" ? "Prethodna" : "Završi"}
      </div>
      <div
        className={`formButton ${canClick? 'bg-(--main-blue)' : '' }  cursor-pointer rounded-full flex items-center justify-center h-10 w-10 ${type == "prev" && " rotate-[-180deg]"} `}
        onClick={validateForm}
      >
        <FontAwesomeIcon icon={faArrowRight} className="text-white" />
      </div>
    </div>
  );
}

export default FormButton;
