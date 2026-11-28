import { useNavigate } from "react-router";
import {useForm} from "react-hook-form";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { toast } from "react-toastify";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
    let dispatch = useDispatch();
    let navigate = useNavigate();
    const [registeredUsers , setRegisteredUsers] = useState(JSON.parse(localStorage.getItem("registered Users")) || []);

    let {register ,handleSubmit , formState : {errors}, reset} = useForm();

    const registerForm = (data) => {
        let arr = [...registeredUsers,data]
        setRegisteredUsers(arr);
        localStorage.setItem("registered Users" , JSON.stringify(arr));
        toast.success("Registration successful");
    }

     const loginForm = (data) => {
       let user = registeredUsers.find((val) => {
        return val.email === data.email && val.password === data.password;
       })

       if(!user){
        toast.error("Invalid email or password");
        return; 
       }

       dispatch(addUser(user));
       localStorage.setItem("loggedInUser" , JSON.stringify(user));
       toast.success("Login successful")
       
       reset();
       
       
    }

    return { navigate, register, handleSubmit, errors, reset , registerForm, loginForm }
}
