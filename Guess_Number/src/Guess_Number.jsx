import { useState } from "react"
import "./App.css"
import Result from "./Result"

const SecretNum=Math.floor(Math.random()*100)+1

function Game() {
    const [term,setTerm]=useState("")

    function handlechange(e){
        setTerm(e.target.value)
    }

    
    return (
        <>
            <div className="Container">
                <div className="head">
                    <label htmlFor="term"> Guess The Number between 1 To 100? </label><br/>
                </div>
                    <input type="number" name="term" id="term" className="input"  onChange={handlechange}/>
                    <Result SecretNum={SecretNum} term={term}/>
            </div>



        </>
    )
}

export default Game;