import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Cronometro from './views/Cronometro.jsx';
import './styles/styles.css'

function App() {

  return (
    <div className='container'>
      <div className='titulo'>
        <h1>Ejercicio 1 - Cronómetro en React</h1>
      </div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Cronometro />} />
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App
