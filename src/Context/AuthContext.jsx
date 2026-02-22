import { createContext , useState} from "react";

export const AuthoContext = createContext()

function AuthoProvider({children}){
    const [logged, setLogged] = useState(false)

    function toggleAutho(){
        setLogged((prev)=>!prev)
    }
    
    return (
        <AuthoContext.Provider value={{logged,toggleAutho}}>
            {children}
        </AuthoContext.Provider>
    )
}

export default AuthoProvider