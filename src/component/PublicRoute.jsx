import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";


export default function PublicRoute({children}){
    const {currentUser,loading} = useAuth()

    if(loading) return null;

    return currentUser ? < Navigate to="/home" replace/> : 
    children    


}