import { useState, useCallback, useEffect, useRef } from 'react'
import './index.css' // Assuming your new CSS is in index.css or a similar file

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
      
    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    // Using a larger range for selection to ensure it works across different browsers/devices
    passwordRef.current?.setSelectionRange(0, 99999); 
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    // Updated class name to match .password-generator-container
    <div className="password-generator-container">
      <h1 className='text-center my-3'>Password generator</h1> {/* Removed specific color classes as CSS handles it */}
      
      {/* Updated class name to match .input-group */}
      <div className="input-group">
        <input
            type="text"
            value={password}
            // Updated class name to match .password-input
            className="password-input" 
            placeholder="Password"
            readOnly
            ref={passwordRef}
        />
        {/* Updated class name to match .copy-button */}
        <button
        onClick={copyPasswordToClipboard}
        className='copy-button'
        >copy</button>
      </div>

      {/* Updated class name to match .controls-group */}
      <div className='controls-group'>
        {/* Updated class name to match .control-item */}
        <div className='control-item'>
          <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer' // Keep cursor-pointer if you like it, otherwise CSS defines cursor
            onChange={(e) => {setLength(e.target.value)}}
          />
          <label>Length: {length}</label>
        </div>
        
        {/* Updated class name to match .control-item */}
        <div className="control-item">
          <input
            type="checkbox"
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={() => {
                setNumberAllowed((prev) => !prev);
            }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        
        {/* Updated class name to match .control-item */}
        <div className="control-item">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App