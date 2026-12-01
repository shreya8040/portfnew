import { OutgoingMessage } from "http";
import { transform } from "next/dist/build/swc";
import { eventNames } from "process";
import { Children, ReactElement } from "react";
import { text } from "stream/consumers";


interface NoteProps{
    rotate?:string;
    bgcolor?:string;
    children?:React.ReactNode;

}
export default function Note({rotate = "0deg", bgcolor = "#a9c50e", children}: NoteProps){
    return(

    <div className = "flex flex-col text-left text-xl size-48 pt-2 pl-3 drop-shadow-xl/25 hover:scale-102 duration-200 ease-in-out hover:-trasalate-y-11" style={{transform:`rotate(${rotate})`, backgroundColor: bgcolor}}>{children}  
    </div>

    )
}
