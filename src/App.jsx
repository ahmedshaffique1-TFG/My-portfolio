import './App.css'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Home page/home'
import About from './About page/about'
import Contact from './Contact page/contact'
import Login from './Login/login'
import NavBar from './components/header/nav'
import Footer from './components/footer/footer'
import Alert from './components/alert/alert'
import Projects from './Project/project'


function App() {
   
  
  return (
    <>
            
      <BrowserRouter>
      <Alert/>
        <NavBar/>
        <Routes>
  
          <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
             <Route path="/contact" element={<Contact />} />
                   <Route path="/login" element={<Login />} />
                   <Route path="/projects" element={<Projects />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
  </>
  )
}

export default App
