import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Components/Home'
import SignIn from './Components/SignIn';
import SignUp from './Components/SignUp';
import Success from './Components/Success';

import {  Routes, Route } from "react-router-dom";  

import './App.css'

function App() {
 

  return (
<>


     <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/success" element={<Success />} />
      </Routes>
      <Footer />


</>
 );
}

export default App
