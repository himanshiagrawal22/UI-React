import React from 'react'

const Rightcardcontent=(props)=>{
    return(
        <div className='absolute top-0 left-0 h-full w-60 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full w-14 h-14 flex justify-center items-center text-2xl font-semibold m-6'>{props.id+1}</h2>
        <p className='px-4 text-white mt-20'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. djgirih joihinijinnionboio in Cumque excepturi eaque illo jhuvu hubibnk?</p>
        <div className='mb-6 px-4 flex flex-row justify-between'>
            <button style={{backgroundColor:props.color}} className='rounded-full px-4 py-2 text-white text-sm'>{props.tag}</button>
            <button style={{backgroundColor:props.color}}className='bg-blue-600 rounded-full px-2 h-10 w-10 text-white'><i class="ri-arrow-right-line"></i></button>
        </div>
      </div>
    )
}
export default Rightcardcontent