"use client"
import Image from "next/image";
import { use, useEffect, useState } from "react";
import Cell from "./components/cell";

const winningcombos = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]


]

export default function Home() {
  
  const [cells, setCells] = useState(["","","","","","","","",""])
  const [go ,setgo] = useState("circle")
  const [winningmessage, setwinningmessage] =useState("")
  useEffect(()=>{
winningcombos.forEach((combo)=>{
  const circlewins = combo.every((cell)=> cells[cell] === "circle")
    const crosswins = combo.every((cell)=> cells[cell] === "cross")

    if(circlewins){setwinningmessage("Circle Wins!")}
    else if(crosswins){setwinningmessage("Cross Wins!")}

})
  }, [cells])


useEffect(()=>{
if(cells.every((cell)=>cell !=="" ) && !winningmessage){setwinningmessage("Draw!")}
},[cells, winningmessage])

  return (
      <div className="container"> 
<div className="gameboard">
{cells.map( (cell, index)=>(
  <Cell 
  id={index}
   go={go}
    setgo={setgo}
     key={index}
      cells={cells}
       setCells={setCells}
       cell={cell} 
       winningmessage={winningmessage}
       />
)) }
</div>
<div>{winningmessage} </div>

{!winningmessage && <div>{`its now ${go} turn!`} </div>}
              </div>
  );
}
