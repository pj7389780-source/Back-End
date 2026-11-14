import { useForm } from "react-hook-form";
import useAuthAPI from "../../config/axiosInstance";
import {useNavigate} from 'react-router'
import { useAuthContext } from "../state/authContext";
export const useAuthHook = () => {
    const api = useAuthAPI();
    const navigate = useNavigate()
  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm();
  const {setAccessToken} = useAuthContext()

  const handleRegister = async(data)=>{
    const res = await api.post("/auth/register",data);
    setAccessToken(res.data.accessToken)
    reset()
    navigate("/profile")
  }
  const getMe = async()=>{
    const res = await api.get("/auth/me")
    return res
  }
  return {
    register,
    errors,
    handleSubmit,
    handleRegister,
    getMe,
  };
};
