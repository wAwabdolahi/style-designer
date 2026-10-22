import './App.css'
import './General.css'
import { NavBar } from "./Components/NavBar/NavBar"
import {Hero} from "./Components/Hero/Hero"
import { QuickButtons } from './Components/QuickButtons/QuickButtons'
function App() {

  return (
    <>
      <NavBar></NavBar>
      <Hero></Hero>
      <QuickButtons></QuickButtons>
    </>
  )
}

export default App
