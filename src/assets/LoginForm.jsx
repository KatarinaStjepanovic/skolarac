import React, { createContext } from "react";
import { useState } from "react";
import { faInfo, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import FormInfo from "./FormInfo"; 
import SchoolData from "./SchoolData";
import AboutMeData from './AboutMeData'

import { PageContext } from "../Context/PageContext";
import PersonalData from "./PersonalData";


function LoginForm() {
  const [showInfo, setShowInfo] = useState(false);
  const [page, setPage] = useState(1);

  return (
    <PageContext.Provider  value={{page, setPage}}>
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
      page == 0 ? <PersonalData /> :
      page == 0 ? < SchoolData /> :
      < AboutMeData />
    }
    </div>
    </PageContext.Provider>
  );
}

//yamjeni 1 i 0 31 32

export default LoginForm;
