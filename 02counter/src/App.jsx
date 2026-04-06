import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  // let [counter,setcounter] = useState(15)
  // //let counter = 15;


  // // Add method logic
  // const addvalue = () => {
  //   //console.log("clicked ", counter);
  //   if(counter < 20){
  //   setcounter(counter + 1);
  //   }
  // }

  // //Remove method logic
  // const removevalue = () => {
  //   if(counter>0){
  //   setcounter(counter -1);
  //   }
  // }

  // return (
  //   <>
  //     <h1>chai aur react</h1>
  //     <h2>Counter value: {counter}</h2>

  //     <button 
  //     onClick={addvalue}
  //     >Add value {counter}</button>
  //     <br/>
  //     <button
  //     onClick={removevalue}
  //     >remove value {counter}</button>
  //     <p>footer: {counter}</p>
  //   </>
  // )

   //Interview questions.
  const [counter,setcounter] = useState(15)
  //let counter = 15;


  // Add method logic
  const addvalue = () => {
    setcounter(prevcount => prevcount +1)
    setcounter(prevcount => prevcount +1)
    setcounter(prevcount => prevcount +1)
    setcounter(prevcount => prevcount +1)

    //console.log("clicked ", counter);
    if(counter < 20){
    setcounter(counter + 1);
    }
  }

  //Remove method logic
  const removevalue = () => {
    if(counter>0){
    setcounter(counter -1);
    }
  }

  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value: {counter}</h2>

      <button 
      onClick={addvalue}
      >Add value {counter}</button>
      <br/>
      <button
      onClick={removevalue}
      >remove value {counter}</button>
      <p>footer: {counter}</p>
      </>
  )
}

export default App
