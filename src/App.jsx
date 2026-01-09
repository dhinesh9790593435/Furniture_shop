import './App.css'
import {Route, Router, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Blog from './components/Blog'


function App() {
 

  return (
    <>

   <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
         <Route path="/services" element={<Services />} />
       <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} /> 
    </Routes>
       
    </>
  )
}

export default App
