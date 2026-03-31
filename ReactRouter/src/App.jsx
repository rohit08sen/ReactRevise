
import React from "react"
import Navbar from "./component/Navbar"
import { Routes,Route } from "react-router-dom"
import Home from "./pages/home"
import Product from "./pages/Product"
import About from "./pages/About"
import Contact from "./pages/Contact"
import ContactInfo from "./component/ContactInfo"
import ContactForm from "./component/ContactForm"
import NotFound from "./component/NotFound"
import Jobs from "./pages/Jobs"
import JobDetails from "./pages/JobDetails"

function App() {
  

  return (
    <>
      <div>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Product />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />}>
              <Route path="info" element={<ContactInfo />} />
              <Route path="form" element={<ContactForm />} />
            </Route>
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App
