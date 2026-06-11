import React from 'react'
import { faInfo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function LoginForm() {
  return (
    <div className='bg-white h-170 w-150 rounded-[10%]'>
        <div className='rounded-[50%] border-2 border-(--main-blue) h-8 w-8 left-20 top-20 absolute flex items-center justify-center'><FontAwesomeIcon icon={faInfo} className='text-(--main-blue) height border-black'/></div>
    </div>
  )
}

export default LoginForm