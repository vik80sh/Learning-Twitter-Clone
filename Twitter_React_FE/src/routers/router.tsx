import {  Routes, Route } from "react-router";
import { Register } from "../components/auth/Register";
import { Login } from "../components/auth/Login";
import { AuthLayout } from "../components/auth/AuthLayout";
import Home from "../components/home/Home";

const RouterComponent = () => {
  return ( 
    <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<div >About</div>} />

      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  )
}

   

    // {/* <Route path="concerts">
    //   <Route index element={<ConcertsHome />} />
    //   <Route path=":city" element={<City />} />
    //   <Route path="trending" element={<Trending />} />
    // </Route> */}
    // {/* <Route path="dashboard" element={<Dashboard />}>
    //   <Route index element={<div >Dashobard Home</div>} />
    //   <Route path="settings" element={<div >Dashobard Settings</div>} />
    // </Route> */}
  



export default RouterComponent
