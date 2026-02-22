import { createContext , useState} from "react";

export const DataContext = createContext()

export default function DataProvider({children}){
    const [state,setState]=useState({
        loading : false,
        error : null,
        data : []
    })

    async function fetchingData(){
        setState({...state,loading:true})
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            const result = await response.json()
            setState({...state,loading:false,data:result})
        } catch (error) {
            setState({...state,loading:false,error:error})
        }
    }

    return (
        <DataContext.Provider value={{state,fetchingData}}>
            {children}
        </DataContext.Provider>
    )
}