import React from "react";

function FormInfo() {
  return (
    <div className=" mt-8">
      <div className="font-bold text-right right-[10%] relative text-4xl">
        <span className="w-[70%]">
          Zašto nam trebaju tvoji <br />
        podaci?
        </span>
        
      </div>
      <div className="flex items-center justify-center relative mt-10">
        <div className="w-[80%]">
        <b>Sigurnost</b> i <b>kvalitet</b> sadržaja na našoj platformi su nam na prvom mjestu.
        Podatke koje nam pružate prilikom registracije koristimo isključivo kako
        bismo potvrdili da iza svakog profila stoji stvarna osoba. <br /><br /> Na
        ovaj način:
        <ul className="list-disc list-outside space-y-2  ">
          <div className="ml-10">
          <li>
            <b>Sprečavamo lažne profile i botove</b> koji mogu narušiti iskustvo
            korištenja stranice.
          </li>
          <li>
            <b>Osiguravamo validnost i tačnost informacija</b> koje se svakodnevno
            objavljuju.
          </li>
          <li>
            <b>Gradimo zajednicu od povjerenja</b> u kojoj su svi korisnici
            zaštićeni.
          </li>
          </div>
        </ul>
        <br /> Vaša privatnost je potpuno sigurna – vaše podatke čuvamo u skladu
        sa svim propisima i nikada ih nećemo dijeliti sa trećim stranama.
        <br /> <br /> <b>Hvala vam što nam pomažete da održimo ovu platformu
        sigurnim i korisnim mjestom za sve!</b>
      </div>
      </div>
    </div>
  );
}

export default FormInfo;
