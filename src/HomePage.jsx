import './General.css'
import { Hero } from "./Components/Hero/Hero"
import { QuickButtons } from './Components/QuickButtons/QuickButtons'
import { Trend } from './Components/Trend/Trend'
import { HowItWorks } from './Components/HowItWorks/HowItWorks'
export function Home() {

  return (
    <>
      <Hero></Hero>
      <QuickButtons></QuickButtons>
      <Trend></Trend>
      <HowItWorks></HowItWorks>

    </>
  )
}

