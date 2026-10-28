import './App.css'
import './General.css'
import { NavBar } from "./Components/NavBar/NavBar"
import {Hero} from "./Components/Hero/Hero"
import { QuickButtons } from './Components/QuickButtons/QuickButtons'
import { Trend } from './Components/Trend/Trend'
import {HowItWorks} from './Components/HowItWorks/HowItWorks'
function App() {

  return (
    <>
      <NavBar></NavBar>
      <Hero></Hero>
      <QuickButtons></QuickButtons>
      <Trend></Trend>
      <HowItWorks></HowItWorks>

    </>
  )
}

export default App
