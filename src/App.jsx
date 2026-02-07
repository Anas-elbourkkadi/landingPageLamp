import { useState } from "react";
import Navbar from "./layout/header";
import IndexHome from "./pages/home";
import { ChangeBgColor, ChangeLamp } from "./context/changeBg";

function App() {
  const [changeColor, setChange] = useState(false);
  const [lamp, setLamp] = useState(false);


  return (
    <>
      <ChangeBgColor.Provider value={{ theValue: changeColor, setValue: setChange }}>
        <ChangeLamp.Provider value={{theLamp:lamp,changImag:setLamp}}>
          <Navbar />
          <IndexHome />
        </ChangeLamp.Provider>
      </ChangeBgColor.Provider>

    </>
  )
}

export default App
