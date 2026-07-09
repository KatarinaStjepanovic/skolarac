import React, { useContext, useRef, useState } from "react";
import FormInput from "../components/FormInput";
import { faPen, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import DateOfBirthInput from "../components/DateOfBirthInput";
import FormButton from "../components/FormButton";
import { UserContext } from "../Context/UserContext";
import { PageContext } from "../Context/PageContext";
import FormHeader from "./FormHeader";
import { focusInput } from "../functions/FocusInput";
import { hasErrorClass } from "../functions/hasErrorClass";

const mainDataForm = [
  {
    id: 1,
    label: "Ime i prezime",
    type: "text",
    name: "imeiprezime",
    placeholder: "Marko Marković",
    icon: faPen,
  },
  {
    id: 2,
    label: "Email",
    type: "email",
    name: "email",
    placeholder: "mojmail@gmail.com",
    icon: faEnvelope,
  },
  {
    id: 3,
    label: "Šifra",
    type: "password",
    name: "password",
    placeholder: "",
    icon: faLock,
    content: "Šifra mora imati najmanje 8 karaktera i barem jedan broj!",
  },
];

function PersonalData() {
  const inputArrayRefs = useRef([]);
  const { user } = useContext(UserContext);
  const { page, setPage } = useContext(PageContext);

  const validateForm = () => {
    if (!hasErrorClass("personalDiv")) {
      Object.values(user["personalData"]).forEach((value) => {
        if (value.trim() == "") return false;
      });

      return true;
    }

    return false;
  };

  return (
    <div className="mt-8" id="personalDiv">
      <FormHeader header={"Dobrodošao!"} />
      <div className="flex flex-col gap-2.5 relative left-1/2 translate-x-[-50%] w-[80%] mt-5">
        {mainDataForm.map((obj) => {
          return (
            <FormInput
              section="personalData"
              key={obj.id}
              {...obj}
              inputArrayRefs={inputArrayRefs}
              focusInput={focusInput}
              inputRef={(node) => {
                if (node) {
                  inputArrayRefs.current[obj.id] = node;
                } else {
                  delete inputArrayRefs.current[obj.id];
                }
              }}
            />
          );
        })}
        <DateOfBirthInput />
      </div>
      <div className="flex items-center justify-between px-[10%] mt-2">
        <div className="flex flex-col mt-2 cursor-pointer relative w-fit">
          <div className="font-bold">Već imaš profil?</div>
          <hr className="w-15 border-1 left-1/2 relative mt-2" />
          <div className="opacity-50 text-xs absolute top-[70%] hover:opacity-100">
            Uloguj se
          </div>
        </div>
        <FormButton type="next" validateForm={validateForm} setPage={setPage} />
      </div>
    </div>
  );
}

export default PersonalData;
