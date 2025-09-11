import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import PokemonCard from './PokemonCard.jsx'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="/cards/:cardId" element={<PokemonCard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
