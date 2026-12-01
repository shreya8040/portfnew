import React from "react" 
interface Noticeprops{
    className?:string;
    children?:React.ReactNode
    style?:React.CSSProperties;
}
export default function Noticeb({className= "flex h-[calc(100dvh-40px)] w-[calc(100dvw-30dvw)] m-[20px] bg-[#73023D] rounded-md pl-[20px] border-style:solid border-[10px] border-[#ffebab]", style, children}:Noticeprops){
    return(
        <div className={`${className}`} style ={{display: "flex", gap: "25px", flexWrap: "wrap"}}>  
        {children} 
        </div>
    );
}