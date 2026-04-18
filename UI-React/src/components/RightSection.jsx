import React from 'react'
import Rightcard from './Rightcard'

const Rightsection=(props)=>{
    return(
        <div id="right" className="h-full  flex flex-nowrap gap-10 overflow-x-auto  w-2/3 py-4 px-4">
            {props.users.map(function(elem,idx){
                return(
                    <Rightcard key={idx} id={idx} img={elem.img} inro={elem.intro} tag={elem.tag} color={elem.color}/>
                )
            })}
        </div>
    )
}
export default Rightsection
