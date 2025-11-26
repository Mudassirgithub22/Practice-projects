import React from 'react'
import './Recipe.css'
import Navlink from 'react-router-dom'

const Meal = ({detail}) => {
     console.log(detail);
  return (
    <>
    <div className='container'>
      <div className='meal'>
      
        {!detail ? "": detail.map((mealItem)=>{
            return(
            <div className='mealimg'key={mealItem.idMeal}>
            <img src={mealItem.strMealThumb} alt=''/>
            <p>{mealItem.strMeal}</p>
            <button>View</button>
            </div>
            )
        })}
    </div>   
    </div>    
    </>
  )
}

export default Meal;

