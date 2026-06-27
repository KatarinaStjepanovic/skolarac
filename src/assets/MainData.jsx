import React, { useContext, useRef, useState } from "react";
import FormInput from "../components/FormInput";
import { faPen, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import DateOfBirthInput from "../components/DateOfBirthInput";
import FormButton from "../components/FormButton";
import { UserContext } from "./UserContext";

//form button validation and click

const mainDataForm = [
  {
    id: 1,
    label: "Ime i prezime",
    type: "text",
    name: "imeiprezime",
    placeholder: "Marko Marković",
    icon: faPen,
    content: "",
  },
  {
    id: 2,
    label: "Email",
    type: "email",
    name: "email",
    placeholder: "mojmail@gmail.com",
    icon: faEnvelope,
    content: "",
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

function MainData() {
  const inputArrayRefs = useRef([]);
  const { userData } = useContext(UserContext);
  const [canClick, setCanClick] = useState(false);

  const focusInput = (e, index) => {
    e.preventDefault();
    if (event.keyCode === 13) {
      inputArrayRefs.current[index + 1]?.focus();
    }
  };

  const validateForm = () => {
    const mainDiv = document.getElementById("mainDiv");
    const inputs = mainDiv.querySelectorAll("input");

    let click = true;
    inputs.forEach((input) => {
      if (input.classList.contains("errorClass")) setCanClick(click);
    });

    setCanClick(click);
  };

  return (
    <div className="mt-8" id="mainDiv">
      <div className="text-right right-[10%] relative">
        <div className="font-bold text-4xl">Dobrodošao!</div>
        <div className="opacity-50 mt-2">
          Unesi podatke i započni učenje na novi način
        </div>
      </div>
      <div className="flex flex-col gap-2.5 relative left-1/2 translate-x-[-50%] w-[80%] mt-5">
        {mainDataForm.map((obj) => {
          return (
            <FormInput
              key={obj.id}
              {...obj}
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
        <FormButton
          type="next"
          validateForm={validateForm}
          canClick={canClick}
        />
      </div>
    </div>
  );
}

export default MainData;
