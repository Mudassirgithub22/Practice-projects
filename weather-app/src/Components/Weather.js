import React, { useEffect, useRef, useState } from 'react';
import './Weather.css';
import Apikey from '../Apikey'

const Weather = () => {
  const inputref=useRef()
  const [weatherdata , setweatherdata]=useState(false);
  const search= async(city)=>{
    try{
      const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${Apikey.key}`

      const response=await fetch(url);
      const data=await response.json();
      console.log(data);
      setweatherdata({
  humidity:data.main.humidity,
  windspeed: data.wind.speed,
  temperature: Math.floor(data.main.temp),
  location:data.name

})
    }
    catch(error){
console.log(error)
    }
  }
  useEffect(()=>{
    search("")
  })

  return (
    <div>
      <div className='weather-box'>
        <div className='search-bar'>
        <input ref={inputref} type='text' placeholder='Enter City Name'></input>
        <img src='Assets/search.png' onClick={()=>search(inputref.current.value)} ></img>
        </div>
        <img src='Assets/clear.png'></img>
        <p className='temperature'>{weatherdata.temperature}'c</p>
        <p className='location'>{weatherdata.location}</p>
        <div className='weather-data'>
          <div className='col'>
            <img src='Assets/humidity.png'></img>
            <p>91%</p>
            <span>{weatherdata.humidity}</span>
          </div>
          <div className='col'>
            <img src='Assets/wind.png'></img>
            <div>
              <p>{weatherdata.windspeed}</p>
              <span>wind Speed</span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Weather;
