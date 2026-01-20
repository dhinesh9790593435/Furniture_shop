"use client";
import React,{useEffect,useState} from "react";
import '../assets/style/Register.css'
import { Label } from "../components/label";
import { Input } from "../components/input";
import { cn } from "../lib/utils";
import {useNavigate} from 'react-router-dom'


import {
  IconBrandGithub,
  IconBrandGoogle,
  IconBrandOnlyfans,
} from "@tabler/icons-react";
import axios from "axios";

export function SignupFormDemo() {

  const navigate = useNavigate()

  const [data,setData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get('http://localhost:4000/login')
      setData(res.data)
      console.log(res.data)
    }

    fetchData()
  },[])


      const [form, setForm] = useState({
    firstname: "",
    email: "",

  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });

    // typing start panna error clear
    setErrors({ ...errors, [e.target.id]: "" });
  };


    const handleSubmit = (e) => {

    e.preventDefault();
    let newErrors = {};

    if (!form.firstname) newErrors.firstname = "First name is required";
    if (!form.email) newErrors.email = "Email is required";
   

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
     const user = data.find(
    (u) =>
      u.firstname === form.firstname &&
      u.email === form.email
  );

  if (user) {
    alert("Login successfully ✅");
    navigate("/home");
  } else {
    alert("Not a user ❌");
  }
  
      
    }
  };






  return (
   <div className="main_back" style={{paddingBottom:'200px'}}>
     <div 
      className="shadow-input mx-auto w-full max-w-md rounded-none  p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 style={{color:'white'}} className="text-xl font-bold text-neutral-800 dark:text-neutral-300">
        Login
      </h2>
     
      <form className="my-8" onSubmit={handleSubmit} >
        
        <LabelInputContainer className="mb-4">
          <Label id="inputBox" htmlFor="email">First Name </Label>
          <Input id="firstname" value={form.firstname} onChange={handleChange} placeholder="Dhinesh" type="text" />
          {errors.firstname && (
            <p className="text-xs text-red-500">{errors.firstname}</p>
          )}
        </LabelInputContainer>
       
        <LabelInputContainer className="mb-4">
          <Label id="inputBox" htmlFor="password">Email</Label>
          <Input id="email" value={form.email} onChange={handleChange} placeholder="projectmayhem@fc.com" type="email" />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email}</p>
          )}
        </LabelInputContainer>

          <button  
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit">
          Submit 
          <BottomGradient />
        </button>
       

        <div
          className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
            type="submit">
            <IconBrandGithub className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">
              GitHub
            </span>
            <BottomGradient />
          </button>
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
            type="submit">
            <IconBrandGoogle className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">
              Google
            </span>
            <BottomGradient />
          </button>
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
            type="submit">
            <IconBrandOnlyfans className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">
              OnlyFans
            </span>
            <BottomGradient />
          </button>
        </div> 
      </form>
    </div>
   </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span
        className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span
        className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};


export default SignupFormDemo;