import React from "react";
import { useState } from "react";
import { faInfo, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FormInfo from "./FormInfo";
import MainData from "./MainData";

function LoginForm() {
  const [showInfo, setShowInfo] = useState(false);
  const [page, setPage] = useState(1);

  return (
    <div className="bg-white h-170 w-150 rounded-[10%] relative text-(--main-blue)">
      <div
        className="rounded-[50%] z-9 border-2 border-(--main-blue) h-8 w-8 left-12 top-12 relative flex items-center justify-center hover:cursor-pointer"
        onClick={() => setShowInfo((prev) => !prev)}
      >
        <FontAwesomeIcon
          icon={showInfo ? faX : faInfo}
          className="text-(--main-blue) height border-black"
        />
      </div>
      {showInfo ? <FormInfo /> : 
      page == 1 ? <MainData /> :
      page == 2 ? < SchoolData /> :
      < AboutMeData />
    }
    </div>
  );
}

export default LoginForm;
