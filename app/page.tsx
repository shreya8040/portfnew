import react from "react";
import Note from "./note";
import Noticeb from "./notice";
export default function Home() {
  return (
    <div style= {{display : "flex", flexDirection: "row", alignItems: "flex-start", gap: "40px"}}>
      
      <Noticeb>
        <Note rotate = '-5deg'>Programming languages
          <div className="text-black list-none text-sm pt-2" style={{textAlign:'left',width: '100%', alignSelf: 'flex-start'}}>
            <li>Python</li>
            <li>Javascript</li>   
            <li>Java</li>
            <li>C/C++</li>
            <li>Lua</li>
            </div>
        </Note>
        <Note rotate = '3deg'>Frameworks and libraries<div className="text-black list-none text-sm" style={{textAlign:'left',width: '100%', alignSelf: 'flex-start'}}>
            <li>React</li>
            <li>Node</li>   
            <li>Electron</li>
            <li>p5</li>
            <li>Numpy, Pandas</li>
            <li>Matplotlib</li>
            </div></Note>
        <Note rotate = '-5deg' bgcolor="#ca8b05"></Note>
        <Note rotate = '3deg'></Note>
        <Note rotate= '3deg' bgcolor="#ca8b05"></Note>
        <Note rotate= '-5deg' bgcolor="#ca8b05">Profiles<div className="text-black list-none text-sm pt-10 " style={{textAlign:'left',width: '100%', alignSelf: 'flex-start'}}>
          <li>Github</li>
          <li>LinkedIn</li>
          </div>
        </Note>
        <div className= 'caveat list-none -translate-y-10' style={{fontSize: "27px" , maxWidth: '330px' , maxHeight:'200px', textAlign: "right", marginTop: '40px', marginLeft: '30px'}}>
        <li>Change is the only constant.</li>
        <li>And because tech embodies this, it's up to us humans to drive the change for the better.</li>
      </div>
      </Noticeb>
    </div>

  );
}
