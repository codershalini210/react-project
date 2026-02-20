import React from 'react'

export default function Infosection(props) {
    let heading = props.heading
    let description = props.description
  return (
    <div className='Infosection'>
        <h1>{heading}</h1>
        <p>{description}</p>
    </div>
  )
}
