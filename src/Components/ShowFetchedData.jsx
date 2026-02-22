import React from "react";
import { DataContext } from "../Context/DataContext";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { AuthoContext } from "../Context/AuthContext";
function ShowFetchedData(){
    const {state,fetchingData} = useContext(DataContext)
    const {theme, toggleTheme} = useContext(ThemeContext)
    const {logged , toggleAutho} = useContext(AuthoContext)
    return (
        <>
          <button className="logBtn" onClick={toggleAutho}>{logged ? 'Log out' : 'Log In'}</button>
          <button className="fetchBtn" onClick={fetchingData} >Fetch data</button>
          <button className='themeBtn' onClick={toggleTheme}>Change Theme to {theme==='light' ? 'Dark' : 'Light'} </button>
            {logged ? (
                state.loading && (
                <p>Loading...</p>
            )
            ) : (
                ''
            )}
            {logged ? (
                state.error && (
                <p>Error in fetching data !</p>
            )
            ) : (
                ''
            )}
            {logged ? (
                <>
                <h3>Welcome user 😉</h3>
                <div className="container">
                {state.data.map((product)=>(
                    <div className="box">
                        <img src={product.image} alt="img" />
                        <p>{product.title}</p>
                        <h3> ₹ {product.price}</h3>
                    </div>
                ))}
                </div>
            </>
            ) : (
                <h2>Please Login to view products</h2>
            )}
        </>
    )
}

export default ShowFetchedData