import { useNavigate } from "react-router";
import {useForm} from "react-hook-form";
export const useAuth = () => {
    let navigate = useNavigate();

    let {register ,handleSubmit , formState : {errors}, reset} = useForm();

    const registerForm = (data) => {

    }

     const loginForm = (data) => {
        
    }

    return { navigate, register, handleSubmit, errors, reset , registerForm, loginForm }
}
