"use client"

import { Dispatch, SetStateAction, MouseEvent } from "react";

type CellProps = {
    id:number;
    go : string;
    setgo: Dispatch<SetStateAction<string>>;
    cells: string[]
    setCells: Dispatch<SetStateAction<string[]>>;
    cell : string
    winningmessage : string
}



const Cell = ({go, setgo, id, cells, setCells , cell, winningmessage} :CellProps) => {

const handleclick = (e: MouseEvent) => {
    if(winningmessage){
        return
    }
    const taken = !!cells[id]
if(!taken){
   
     if(go === "circle"){
        handlecellchange("circle")
    setgo("cross")
    }

     else if(go === "cross") {
         handlecellchange("cross")

        setgo("circle")
     }

}

   
        
    }

    const handlecellchange = (celltochange: string) => {
        let copycells = [...cells]
        copycells[id] = celltochange
        setCells(copycells)
    }


return(
    <div className="square" onClick={handleclick} >
<div className={cell}>{cell ? (cell === "circle" ? "🅾️" : "❌") : ""}</div>

</div>
) ;
};

export default Cell;
