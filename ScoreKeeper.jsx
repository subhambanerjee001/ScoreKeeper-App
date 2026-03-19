import React, { useState } from 'react'

const ScoreKeeper = () => {
    const [runs, setRuns] = useState(0);
    const [wickets,setWickets] = useState(0);
    
    function combined(param){
      if (param === "W"){
        if (wickets < 10 ){
        setWickets(wickets+1)
      }
      }
      else{
        if (wickets <10) {
            setRuns(runs+param);
        }
        
      }
    }
  return (
    <>
    <h1>Score Keeper</h1>
    <p>{runs}/{wickets}</p>
    <button onClick={() => combined(0)}>0</button>
    <button onClick={() => combined(1)}>1</button>
    <button onClick={() => combined(2)}>2</button>
    <button onClick={() => combined(3)}>3</button>
    <button onClick={() => combined(4)}>4</button>
    <button onClick={() => combined(6)}>6</button>
    <button onClick={() => combined("W")}>W</button>
    </>
  )
}

export default ScoreKeeper