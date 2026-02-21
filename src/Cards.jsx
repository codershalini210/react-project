
import React from 'react'
import acat from "./assets/acat.webp"
import children from "./assets/children.webp"
import preschool from "./assets/preschool.webp"
export default function Cards() {
    let Categories =[
        {name :"Adult Category",agegroup:"(15-60 yrs)",imgsrc:acat,totalwinners:25},
        {name :"Children Category",agegroup:"(7-14 yrs)",imgsrc:children,totalwinners:35},
        {name :"Preschool Category",agegroup:"(2-6 yrs)",imgsrc:preschool,totalwinners:15},
        
    ]
    let CategoriesUI = Categories.map((category)=>
    {
        return <div className='Category'>
        <h1>{category.name}  </h1>
        <img src={category.imgsrc} alt="" />
        <div>Total Winners : {category.totalwinners} </div>
        <div>Age Group: {category.agegroup}</div>
        <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consectetur sequi rerum maiores laudantium neque facere quo corporis ratione, tempora, facilis voluptatem ipsa ea tempore quisquam ad nam totam blanditiis minima!
        </div>
    </div>
    })
  return (
    <div className='Category-container'>
        {CategoriesUI}

    </div>
  )
}
