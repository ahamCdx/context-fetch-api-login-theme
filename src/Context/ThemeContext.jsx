import { createContext , useState , useEffect } from "react";

export const ThemeContext = createContext()

export default function ThemeProvider({children}){
    const [theme, setTheme] = useState('light')

    function toggleTheme(){
        setTheme((prev)=>(
            prev==='light' ? 'dark' : 'light'
        ))
    }
    

    useEffect(()=>{
        document.body.className = theme.toLocaleLowerCase()
    },[theme])

    return (
        <ThemeContext.Provider value={{theme , toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )

}