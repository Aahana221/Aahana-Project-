
import { Routes, Route } from "react-router-dom";
import HomePage from './Pages/Home'
import AboutPage from "./Pages/about";
import ContactPage from "./Pages/contact";
import {Link} from "react-router-dom";
import Navbar from "./component/NavBar";
import { PhoneField } from "./examples/ch01-controlled-component";
import { SimpleForm } from "./examples/ch02-one-handler";
import { PatientForm } from "./examples/ch03-multi-field-form";
import { NewsletterForm } from "./examples/ch04-reusable-handler";


function App() {
  return (<>
  <Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/about" element={<AboutPage/>} />
    <Route path ="/contact/:id" element={<ContactPage/>}/>
    
  </Routes>
  <Navbar/>
  <PhoneField/>
  <SimpleForm/>
  <PatientForm/>
  <NewsletterForm/>
  

  {/* <Link to="/issues">View Issues</Link>
  <Link to="/about">About</Link>
  <Link to={`/issues/${isSecureContext.id}`}>View this isssue</Link> 
   */}
  </>)


}

export default App


