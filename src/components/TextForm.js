import React, { useState } from 'react'

export default function TextForm(props) {
    const [text,setText] = useState("");
    const handleUpCase =() =>{
if (text) {
setText(text.toUpperCase());
props.showAlert("All text has been converted to upper case!","success");
}
}
const handleloCase =() =>{
if (text) {
setText(text.toLowerCase());
props.showAlert("All text has been converted to  lower case!","success");
}
}
const handleclCase = () => {
setText(""); 
props.showAlert("All text has been cleared!","success");
}
const handleOnChange=(event)=>{

setText(event.target.value);
}
const handlealternaingCase = () => {
if (text) {
// Split the text into array of characters, transform each, then join back
const alternatingText = text.split('').map((char, index) => {
if (index % 2 === 0) {
    return char.toUpperCase();
} else {
    return char.toLowerCase();
}
}).join('');

setText(alternatingText);
}
props.showAlert("All text has been alternated!","success");
}
const handlecopy= () =>{
navigator.clipboard.writeText(text);
props.showAlert("All text has been copied to clipboard!","success");
}
const handleRemoveSpace =() => {
let NewText = text.split(/[ ]+/);
setText(NewText.join(" "))
props.showAlert("All the extra spaces has been removed!","success");
}

return(
<>
<div className="container" style={{color:props.mode==='dark'?'white':'#042743'}} >
<h1>{props.heading}</h1>
<div className="mb-3">
<textarea className="form-control" value={text} style={{backgroundColor:props.mode==='dark'?'#13466e':'white', color:props.mode==='dark'?'white':'#042743' }} onChange={handleOnChange} id="myBox" rows="8"></textarea>
  </div>
       <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handleUpCase}>Convert to uppercase</button>
       <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handleloCase}>Convert to Lowercase</button>
       <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handlealternaingCase}>Convert to AlTeRnAtInG cAsE</button>
        <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handleRemoveSpace}>Remove Extra spaces</button>
       <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handlecopy}>Copy All Text</button>
       <button className="btn btn-primary mx-2 my-2" disabled={text.length===0} onClick={handleclCase}>Clear All Text</button>
   </div>
     <div className="container my-3" style={{color:props.mode==='dark'?'white':'#042743'}} >
            <h1>Your Text Summary</h1>
            <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
            <p>{0.008 * text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Mintues to read</p>
            <h2>Previews</h2>
            <p>{text.length>0 ?text:"Nothing to preview" }</p>

   </div>
</>
)}
