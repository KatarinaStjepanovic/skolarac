import React, { useContext, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faBookOpen } from "@fortawesome/free-solid-svg-icons";

import { focusInput } from "../functions/FocusInput";
import { hasErrorClass } from "../functions/hasErrorClass";
import RadioButtonInput from "./RadioButtonInput";
import FormHeader from "./FormHeader";
import FormInput from "../components/FormInput";
import FormButton from "../components/FormButton";
import { PageContext } from "../Context/PageContext";
import { UserContext } from "../Context/UserContext";

const schoolInputs = [
  {
    id: 1,
    label: "Škola",
    type: "text",
    name: "skola",
    placeholder: `Elektrotehnička škola "Nikola Tesla"`,
    icon: faBook,
    layout: "full",
  },
  {
    id: 2,
    label: "Smjer",
    type: "text",
    name: "smjer",
    placeholder: "Računarstvo i programiranje",
    icon: faBookOpen,
    layout: "full",
  },
  {
    id: 3,
    label: "Grad",
    type: "text",
    name: "grad",
    placeholder: "Banja Luka",
    icon: "",
    layout: "split",
  },
];

//crvena boja za label, access u css // js, siva kad je notRequired, razred radio button provjera

function SchoolData() {
  const inputArrayRefs = useRef([]);
  const [required, setIsRequired] = useState(true);
  const { user, setUser } = useContext(UserContext);
  const { setPage } = useContext(PageContext);

  useEffect(() => {
    inputArrayRefs.current.map((input) => {
      if (input.name == "grad") return;

      if (!required) {
        if (input.classList.contains("errorClass"))
          input.classList.remove("errorClass");

        input.value = "";
        setUser((prev) => ({
          ...prev,
          ["schoolData"]: {
            ...prev["schoolData"],
            [input.name]: "",
          },
        }));
        input.classList.add("notRequired");
        input.readOnly = true;
        setUser((prev) => ({ ...prev, [input.name]: "" }));
        input.labels[0].classList.add("notRequired");
      } else {
        input.classList.remove("notRequired");
        input.labels[0].classList.remove("notRequired");
        input.readOnly = false;
      }
    });
  }, [required]);

  //menage that part, make it more clean, validate form make sure that radio works

  const validateForm = () => {
    let isValid = true;
    if (!hasErrorClass("schoolDataDiv")) {
      if (!required) isValid = user["grad"] != "";
      else {
        Object.values(user["schoolData"]).map((value) => {
          console.log(value);
          if (value.trim() === "") isValid = false;
        });
      }
    } else isValid = false;

    return isValid;
  };

  return (
    <div className="mt-8" id="schoolDataDiv">
      <FormHeader header={"Školski podaci"} />
      <div className="flex flex-col gap-2.5 relative left-1/2 translate-x-[-50%] w-[80%] mt-5">
        {schoolInputs
          .filter((obj) => obj.layout == "full")
          .map((obj) => {
            return (
              <FormInput
                section="schoolData"
                required={required}
                key={obj.id}
                inputArrayRefs={inputArrayRefs}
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

        <div className="flex flex-row gap-1 mt-2 ">
          <div className="w-1/3">
            <RadioButtonInput
              section="schoolData"
              header="Razred"
              values={["prvi", "drugi", "treći", "četvrti"]}
              name="razred"
              other="Nisi učenik?"
              otherText="I to je u redu! Preskoči ove podatke, sledeća forma je za tebe."
              setIsRequired={setIsRequired}
            />
          </div>
          <div className=" ">
            {(() => {
              const gradObj = schoolInputs.find((obj) => obj.name === "grad");
              return (
                <FormInput
                  section="schoolData"
                  key={gradObj.id}
                  inputArrayRefs={inputArrayRefs}
                  {...gradObj}
                  focusInput={focusInput}
                  inputRef={(node) => {
                    if (node) inputArrayRefs.current[gradObj.id] = node;
                    else delete inputArrayRefs.current[gradObj.id];
                  }}
                />
              );
            })()}
          </div>
        </div>
        <div className="flex items-center justify-between mt-10 w-full">
          <FormButton type={"prev"} setPage={setPage} />
          <FormButton
            type={"next"}
            setPage={setPage}
            validateForm={validateForm}
          />
        </div>
      </div>
    </div>
  );
}

export default SchoolData;
