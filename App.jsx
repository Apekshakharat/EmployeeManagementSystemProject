import './App.css'
import EmployeeComponent from './components/EmployeeComponent'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import {BrowserRouter, Route, Routes} from 'react-router-dom'

function App() {

  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>
      <Routes>
        {/* //http:localhost:5173 */}
         <Route path='/' element = {<ListEmployeeComponent/>}></Route>
        {/* //http:localhost:5173/employees */}
        <Route path='/employees' element = {<ListEmployeeComponent/>}></Route>
        {/* //http:localhost:5173/add-employee */}
        <Route path="/add-employee" element={<EmployeeComponent />} />
        {/* //http:localhost:5173/edit-employee/1 */}
        <Route path="/update-employee/:id" element={<EmployeeComponent />} />
      </Routes>
    <FooterComponent/>
    </BrowserRouter>
    </>
  )
}

export default App
