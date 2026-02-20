import React from 'react'
export default function Propseg(props) {   
    let name = props.name
    let contact = props.contact
  return (
    <div>welcome {name} we will contact you on {contact}</div>
  )
}
