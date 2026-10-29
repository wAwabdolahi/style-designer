import './App.css'
import './General.css'
import { Layout } from './Components/Layout'
import { Home } from './HomePage'
import { BrowserRouter, Routes, Route } from "react-router";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home/>} />
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
