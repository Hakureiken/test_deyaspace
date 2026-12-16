import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Recette from './components/Recette.jsx';
import RecetteDetail from './components/RecetteDetail.jsx';
import RecetteCreate from './components/RecetteCreate.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Recette />} />
          <Route path="/recettes/:id" element={<RecetteDetail />} />
          {/* <Route path="/recettes/create" element={<RecetteCreate />} /> */}
        </Routes>
      </BrowserRouter>
  )
}

export default App
