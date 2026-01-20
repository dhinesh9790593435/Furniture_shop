import './App.css'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Blog from './components/Blog'
import ProductOrder from './pages/ProductOrder'
import  SignupFormDemo  from './pages/RegisterLogin'
import Signin from './pages/Signin'

function App() {


  return (
    <>

    
   

   <Routes>
        <Route path="/" element={ <SignupFormDemo/>} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path='/productorder' element= {<ProductOrder/>}></Route>
    </Routes>
       
    </>
  )
}

export default App
