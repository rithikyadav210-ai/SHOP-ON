import { useContext,createContext,useState,useEffect } from "react";
const Authcontext=createContext()
export function Authprovider({children}){
    const[islogin,setislogin]=useState(()=>{
      const isloggedin = localStorage.getItem("islogin")
      return isloggedin==="true";
      

    })
    function login(){
        setislogin(true)
      }
      function logout(){
        setislogin(false)
      }
    useEffect(()=>{
        localStorage.setItem("islogin",JSON.stringify(islogin))
    },[islogin])
    return(
        <Authcontext.Provider value={{islogin,login,logout}}>
            {children}
        </Authcontext.Provider>
    )

}export function useAuth(){
    return useContext(Authcontext)
}