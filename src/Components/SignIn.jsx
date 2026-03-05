import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    const correctUser = { name: "deva", email: "deva@gmail.com", password: "deva" };

    if (
      data.name === correctUser.name &&
      data.email === correctUser.email &&
      data.password === correctUser.password
    ) {
      navigate("/success");
    } else {
      alert("Password fill the forms");
    }
  };
return(
<>


<div className=" flex w-full min-h-screen  p-5 bg-gray-900  justify-center items-center">


<form onSubmit={handleSubmit} className="space-y-6  flex flex-col   max-w-sm items-center w-full rounded-lg  h-auto pb-8 pt-5 bg-gray-50/10 border border-gray-100/20">
<div className="">
    <h3 className=" text-xl text-gray-500 font-semibold">Sign In</h3>
</div>

<div className=" flex  w-full items-center   flex-col ">
    <label htmlFor="name" className="text-sm text-gray-100/30 py-0.5 self-start pl-10">UserName</label>
    <input onChange={(e)=>setData( {...data,name:e.target.value })} value={data.name} className= "px-3 w-[80%] bg-gray-600 outline-none  rounded py-1"  placeholder="Enter the user name" type="text" name="name" id="name" aria-label="name" />
</div>


<div className=" flex  w-full items-center    flex-col ">
    <label htmlFor="email" className="text-sm py-0.5 text-gray-100/30 self-start pl-10">Email</label>
    <input onChange={(e)=> setData({...data,email: e.target.value})} value={data.email} className= "px-3 bg-gray-600  outline-none w-[80%] rounded py-1"  placeholder="Enter your a email id " type="email" name="email" id="email" aria-label="email" />
</div>

<div className="flex  w-full items-center    flex-col  ">
    <label htmlFor="password" className="text-sm py-0.5 text-gray-100/30 self-start pl-10">Password</label>
    <input onChange={(e)=>setData({...data,password:e.target.value})} value={data.password} className= "px-3 w-[80%] bg-gray-600  outline-none  rounded py-1"  placeholder="Enter the Password" type="password" name="password" id="password" aria-label="password" />
</div>

<button className="flex px-3 py-2 bg-gray-500 text-md rounded-lg w-[80%] justify-center items-center  cursor-pointer active:scale-95 transition-all duration-300 ease-in-out"  type="submit">
Submit
</button>


</form>



</div>


</>

);
}