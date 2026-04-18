import React from 'react'
import Leftsection from './Leftsection'
import Rightsection from './RightSection'

const Section2=(props)=>
{
    return(
        <div className='h-[87vh] py-6 px-8 flex items-center gap-6'>
            <Leftsection/>
            <Rightsection users={props.users}/> 
        </div>
    )
}
export default Section2
