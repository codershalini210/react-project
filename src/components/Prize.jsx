import React from 'react'

export default function Prize(props) {
    let heading =  props.heading
    let prizes = props.prize
    let prizesui = prizes.map((p)=><li>{p}</li>)
  return (
    <div className='prize-section '>
        <h2>{heading}</h2>
    <ul>
        {prizesui}
        </ul></div>

  )
}
