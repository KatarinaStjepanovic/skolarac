import React from 'react'
import FormInput from './FormInput'
import { faPen, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons'
import DateOfBirthInput from './DateOfBirthInput'


function MainData() {
    const mainDataForm = [ 
        {
            id: 1,
            label: "Ime i prezime",
            type: "text",
            name:"Imeiprezime",
            placeholder: "Marko Marković",
            icon: faPen,
            content: ""
        },
          {
            id: 2,
            label: "Email",
            type: "mail",
            name:"mail",
            placeholder: "mojmail@gmail.com",
            icon: faEnvelope,
            content: ""
        },
        {
            id: 3,
            label: "Šifra",
            type: "password",
            name:"password",
            placeholder: "",
            icon: faLock,
            content: "Šifra mora imati najmanje 8 karaktera i barem jedan broj!",
        },


    ]

  return (
    <div className='mt-8'>
    <div className='text-right right-[10%] relative'>
      <div className='font-bold text-4xl'>Dobrodošao!</div>
      <div className='opacity-50 mt-2'>Unesi podatke i započni učenje na novi način</div>
      </div>
      <div className='flex flex-col gap-2.5 relative left-1/2 translate-x-[-50%] w-[80%] mt-5'>
        {mainDataForm.map((obj, index) => {
            return <FormInput key={index} {...obj}/>
        })}
      <DateOfBirthInput/>

      </div>
    </div>
  )
}

export default MainData