import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './paginas/Login'
import Contact from './paginas/Contact'
import MenuPrincipal from './paginas/MenuPrincipal'
import Register from './paginas/Register'
import TablaUsuarios from './paginas/TablaUsuarios'
import Navbar from './componentes/Navbar'
function App() {
  return (
    
      <div>
        <BrowserRouter>
          <Navbar></Navbar>
          <Routes>
            <Route path='/menu' element={<MenuPrincipal></MenuPrincipal>}></Route>
            <Route path='/log' element={<Login></Login>}></Route>
            <Route path='/cont' element={<Contact></Contact>}></Route>
            <Route path='/reg' element={<Register></Register>}></Route>
            <Route path='/tab' element={<TablaUsuarios></TablaUsuarios>}></Route>
          </Routes>
        </BrowserRouter>

      </div>
        
      
      
    
  )
}

export default App
