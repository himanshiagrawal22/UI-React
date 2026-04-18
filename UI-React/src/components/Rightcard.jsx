import React from 'react'
// import img from '../assets/image.png'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-full w-60 shrink-0 relative rounded-2xl overflow-hidden'>
      <img className='h-full object-cover'  src={props.img} alt="image"/>
      <Rightcardcontent id={props.id} color={props.color} tag={props.tag}/>
    </div>
  )
}

export default Rightcard