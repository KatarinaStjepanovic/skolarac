import React from 'react'

function FormHeader({header}) {
  return (
     <div className="text-right right-[10%] relative">
           <div className="font-bold text-4xl">{header}</div>
           <div className="opacity-50 mt-2">
             Unesi podatke i započni učenje na novi način!
           </div>
         </div>
  )
}

export default FormHeader