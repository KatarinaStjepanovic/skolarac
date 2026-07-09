import React from "react";
import { handleChange } from "../functions/handleChange";

//  <FormInput
//       section="oMeni"
//       label=""
//       type="textarea"
//       name="textOMeni"
//       icon=""
//     />

function FormTextArea(props) {
  return (
    <div className="">
      <div>
        <label className="font-bold">{props.label}</label>
        <div className="text-xs opacity-20">{props.text}</div>
      </div>
      <textarea
        name={props.name}
        className="w-full border-2 border-(--main-blue) rounded-[30px] resize-none p-5 mt-2"
        placeholder={props.placeholder}
        onChange={(e) => handleChange(e, props.setUser, props.section)}
      ></textarea>
    </div>
  );
}

export default FormTextArea;
