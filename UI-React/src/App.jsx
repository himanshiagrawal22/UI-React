import React from 'react'
import './index.css'
import Section1 from './components/Section1'

const App=()=> {
  const users = [
    {
      img:'https://tse1.mm.bing.net/th/id/OIP.9k_GOA2TNHH70WjDdav4owHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      intro:'1',
      tag:'Satisfied',
      color:'royalblue',
    },
     {
      img:'https://img.freepik.com/free-photo/vertical-photo-thoughtful-girl-office_144627-76670.jpg?t=st=1700207603~exp=1700208203~hmac=7c23d21aa96e4f7124c46180695e93034ef6f0304e23e8edd48c321b40831e31',
      intro:'2',
      tag:'Underserved',
      color:'pink',
    },
     {
      img:'https://tse1.mm.bing.net/th/id/OIP.yDe6E8CpAm4Q7pP5I6gLfQAAAA?w=400&h=400&rs=1&pid=ImgDetMain&o=7&rm=3',
      intro:'3',
      tag:'Underbanked',
      color:'orange',
    },
     {
      img:'https://img.freepik.com/premium-photo/brunette-businesswoman-with-wavy-long-hair_995200-10439.jpg',
      intro:'4',
      tag:'Underbanked',
      color:'royalgreen'
    }

  ]
  return (
    <div>
     <Section1 users={users}/>
    </div>
  )
}

export default App