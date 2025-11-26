import React from 'react'
import Weather from './Components/Weather';
import Practice from './Components/Practice';
import RecipeApp from './Components/RecipeApp';
import { BrowserRouter,Route,Routes } from 'react-router-dom';

const App = () => {
  let value=10;
  return (
    <div>
      
      <Routes>
      {/* <Weather/>
      <Practice/>  */}
      <Route path='/' element={<RecipeApp/>}/> 
      </Routes> 
      
    </div>
  )
}

export default App
