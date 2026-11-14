import { createContext, useContext, useState } from "react";

const authContext = createContext()

export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null)
    const [user, setUser] = useState(null)
  return (
    <authContext.Provider
      value={{ accessToken, setAccessToken, user, setUser }}
    >
      {children}
    </authContext.Provider>
  );
};
export const useAuthContext = ()=>{
    const context = useContext(authContext);
    if(!context){
        console.log("Add some fucking context")
        return;
    }
    return context
}