"use client";
import React,{useState} from "react";
import '../assets/style/Register.css'
import { Label } from "../components/label";
import { Input } from "../components/input";
import { cn } from "../lib/utils";
import {useNavigate} from 'react-router-dom'
import axios from 'axios'



export function SignupFormDemo() {
  
  const navigate = useNavigate()

  const goToSignin = () => {
    navigate('/signin');
  };


    const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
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
    if (!form.lastname) newErrors.lastname = "Last name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.phone) newErrors.phone = "Phone number is required";
    if (!form.password) newErrors.password = "Password is required";
    if (!form.confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";

    if (
      form.password &&
      form.confirmPassword &&
      form.password !== form.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const res = axios.post('http://localhost:4000/register',form)
      alert("Register successfully ✅");
      navigate('/home')
      console.log(form);
      
    }
  };


  return (
   <div className="main_back">
     <div 
      className="shadow-input mx-auto w-full max-w-md rounded-none  p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 style={{color:'white'}} className="text-xl font-bold text-neutral-800 dark:text-neutral-300">
        Register
      </h2>
     
      <form className="my-8"  onSubmit={handleSubmit} >
        <div
          className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label id="inputBox" htmlFor="firstname">First name</Label>
            <Input id="firstname" value={form.firstname} onChange={handleChange} placeholder="Tyler" type="text" />
            {errors.firstname && (
            <p className="text-xs text-red-500">{errors.firstname}</p>
          )}
          </LabelInputContainer>
          <LabelInputContainer>
            <Label id="inputBox" htmlFor="lastname">Last name</Label>
            <Input id="lastname" value={form.lastname} onChange={handleChange} placeholder="Durden" type="text" />
             {errors.lastname && (
            <p className="text-xs text-red-500">{errors.lastname}</p>
          )}
          </LabelInputContainer>
        </div>
        <LabelInputContainer className="mb-4">
          <Label id="inputBox" htmlFor="email">Email </Label>
          <Input id="email" value={form.email} onChange={handleChange} placeholder="projectmayhem@fc.com" type="email" />
           {errors.email && (
            <p className="text-xs text-red-500">{errors.email}</p>
          )}
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label id="inputBox" htmlFor="phone">Phone Number </Label>
          <Input id="phone" value={form.phone} onChange={handleChange} placeholder="+91-xxxxxxxxxx" type="text" />
           {errors.phone && (
            <p className="text-xs text-red-500">{errors.phone}</p>
          )}
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label id="inputBox" htmlFor="password">Password</Label>
          <Input id="password" value={form.password} onChange={handleChange} placeholder="••••••••" type="password" />
           {errors.password && (
            <p className="text-xs text-red-500">{errors.password}</p>
          )}
        </LabelInputContainer>
        <LabelInputContainer className="mb-8">
          <Label htmlFor="twitterpassword">Confirm  password</Label>
          <Input id="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" type="twitterpassword" />
           {errors.confirmPassword && (
            <p className="text-xs text-red-500">{errors.confirmPassword}</p>
          )}
        </LabelInputContainer>
         <button  
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit">
          Submit 
          <BottomGradient />
        </button>

        <button style={{marginTop:'20px'}} onClick={goToSignin}
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]">
          Sign in &rarr;
          <BottomGradient />
        </button>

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