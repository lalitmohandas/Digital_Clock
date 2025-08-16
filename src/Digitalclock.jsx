import React, { useState } from 'react'

function Digitalclock() {
    let date=new Date().toLocaleTimeString()
    let[time,settime]=useState(date)

    const update=()=>{
        let date=new Date().toLocaleTimeString()
        settime(date)
    }
    setInterval(()=>{
        update()
    },1000)
  return (
  <>
  <main>
    <div>
      <h2>Digital Clock</h2>
    <h3>{time}</h3>
  </div>
  </main>
  </>
  )
}

export default Digitalclock