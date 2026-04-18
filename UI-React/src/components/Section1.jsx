import React from 'react'
import Nav from './Nav'
import Section2 from './section2'
const Section1=(props)=>{
    return(
        <div className='h-screen w-full'>
            <Nav/>
            <Section2 users={props.users}/>
        </div>
    )
}
export default Section1