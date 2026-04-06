import { useState, useCallback,useEffect,useRef } from 'react'
// import './App.css'

function App() {
  const [count, setCount] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setPassword] =useState("")

  //useRef hook
  const passwordRef = useRef(null)
 
  //usecallback hook
  const passwordGenerator = useCallback(() => {
    let pass=""
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberAllowed) str +="0123456789"
    if(charAllowed) str +="!@#$%^&*()_+~`|}{[]:;?<>,./-=" 
  
    for(let i=1; i<=length; i++)
    {
      let char = Math.floor(Math.random()*str.length +1)
      pass += str.charAt(char)
    }
    setPassword(pass)

  },[length, numberAllowed, charAllowed, setPassword])

  const passwordGenertor = useCallback(() =>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(password)},[password])
  }

  //useEffect hook
  useEffect(()=> {
    passwordGenerator()}, [length, numberAllowed, charAllowed, passwordGenerator]
  )

  return (
    <>
     <div className = "w-full max-md mx-auto shadow-md rounded-lg px-4 py-3 my-8
     bg-gray-800 text-orange-500">

      <h1 className="text-white text-center my-3">
        password generator
      </h1>
     
     
      <div className ="flex shadow rounded-lg overflow-hidden mb-4">
        <input 
        type="text" 
        value={password}
        className="outline-none w-full py-1 px-3"
        placeholder = "Password"
        readOnly
        ref={passwordRef}
        />

        <button
        onClick={copypasswordToclipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >
          Copy
          </button>
      </div>

      <div className='flex text-sm gap-x-3'>
        <div className ='flex item-center gap-x-1'>
          <input 
          type="range"
          min = {6}
          max = {100}
          value = {length}
          className='cursor-pointer'
          onChangeCapture={(e)=>{setLength(e.target.value)}}
          />
          <label> Length: {length}</label> 
        </div>

        <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id ="numberInput"
          onChange={()=>{
            setNumberAllowed((prev)=> !prev);
          }} 
          />
          <label htmlFor="numberInput"> Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked={charAllowed}
          id="characterInput"
          onChange={()=>{
            setcharAllowed((prev)=>!prev);
          }}
           />
           <label htmlFor="characterInput"> Characters</label>
        </div>
      </div>
     
    </>
  )
}


export default App
