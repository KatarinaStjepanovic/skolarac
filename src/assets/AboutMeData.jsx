import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faImage } from "@fortawesome/free-solid-svg-icons";

import FormHeader from "./FormHeader";
import FormInput from "../components/FormInput";
import FormTextArea from "../components/FormTextArea";
import { UserContext } from "../Context/UserContext";

function AboutMeData() {
  const { setUser } = useContext(UserContext);

  return (
    <div className="mt-8">
      <FormHeader header="Nešto više o tebi" />
      <div className="flex flex-col gap-2.5 relative left-1/2 translate-x-[-50%] w-[80%] mt-5">
        <div className="flex flex-col relative">
          <div className="font-bold">Profilna slika</div>
          <div className="flex items-center justify-center bg-red-200">
            <div className="rounded-full border-4 border-(--main-blue) w-30 h-30 flex items-center justify-center">
              <FontAwesomeIcon icon={faUser} className="text-4xl" />
            </div>
            <div className="addImage absolute bg-(--main-blue) h-10 w-10 flex items-center justify-center rounded-full bottom-[-10%] left-[52%] cursor-pointer">
              <FontAwesomeIcon icon={faImage} className="text-white" />
            </div>
          </div>
        </div>
        <FormTextArea
          setUser={setUser}
          label="O meni"
          text="Pomozi nam da te bolje upoznamo"
          placeholder=" Zdravo! Ja sam...."
          name="textOMeni"
          section='oMeni'
        />
        <div></div>
      </div>
    </div>
  );
}

export default AboutMeData;
