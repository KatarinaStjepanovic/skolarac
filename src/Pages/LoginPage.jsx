import React from "react";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import LoginForm from "../assets/LoginForm";

function LoginPage() {
  return (
    <div className="h-screen position-relative overflow-hidden flex flex-col">
      <img src="/SkolaracLogo.png" alt="logo" className="h-30 w-30" />
      <div className="border-4 z-1 absolute bg-transparent w-210 h-210 rounded-[50%] border-white translate-x-[-40%] top-34"></div>
      <div className="smallCircleDiv absolute z-10 bg-transparent translate-x-[-40%] w-210 h-210 top-34 ">
        <div className="smallCircle rounded-[50%] bg-white w-[30px] h-[30px] absolute top-0 left-[61%]"></div>
      </div>
      <div className="bg-(--main-blue) h-90 w-150 z-5 left-18 absolute top-1/2"></div>

      <div className=" z-10 absolute top-1/2 left-18 h-90 w-150 place-content-center flex flex-col gap-2 ">
        <div className="text-white text-[40px] ">
          <b>
            Rješenje za sve <br /> tvoje školske muke
          </b>
        </div>
        <div className="text-[10px] text-white w-55">
          Bilo da si iz oblasti elektrotehnike, programiranja ili bilo koje druge pomoć pri školovanju nalazi se ovdje. Postavi pitanje,
          dobij brz odgovor ili pronadji rješenje za sva pitanja u moru skripti
          koje postavljaju srednjoškolci kao ti!
        </div>
          <div className="flex items-center gap-2 learnMoreDiv">
            <div className="showDetailsBtn bg-white h-10 w-10 rounded-[50%] flex items-center justify-center">
              <FontAwesomeIcon
                icon={faArrowDown}
                className="text-(--main-blue) text-lg rotate-270"
              />
            </div>
            <div className="learnMoreText text-white opacity-[50%] text-[10px] duration-300">Pročitaj više</div>
          </div>
      </div>
      <div className="right-22 top-1/2 translate-y-[-50%] absolute">
        <LoginForm/>
      </div>
    </div>
  );
}

export default LoginPage;
