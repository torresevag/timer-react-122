import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';


  const SecondsCounter = () => {
    const [contador, setContador] = useState(1);

    useEffect(() => {
      const intervalId= setInterval(() => {
        setContador(contador => contador + 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }, []);
 
    const reset = () =>{
      setContador(0)
    };

  return (
    <div>
        <div className="tickTack">
          <h1>{contador}</h1>
          <h2>Your time is running out...</h2>
        </div>
      <div>
        <button className="btn" onClick={reset}>RESET</button>
      </div>
   </div>
      )
};

function App() {
  const [count, setCount] = useState(0);
  return(
    <div>
      <SecondsCounter/>
     

    </div>
  )

  };

export default App;
