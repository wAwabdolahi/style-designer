import './App.css'
import './General.css'
import { Layout } from './Components/Layout'
import { Home } from './HomePage'
import { OutfitDetail } from './Components/OutfitDetail/OutfitDetail'
import {ProductListing} from './Pages/ProductListing'
import { BrowserRouter, Routes, Route } from "react-router";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
          </Route>
          <Route element={<Layout />}>
            <Route path="/styles" element={<ProductListing />} />
          </Route>
          <Route element={<Layout />}>
            <Route path="/outfitDetail" element={<OutfitDetail />} />
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
