import React from 'react'

export default function Alert(props) {
  const capital = (word) =>{
    const Lowe = word.toLowerCase();
    return Lowe.charAt(0).toUpperCase() + Lowe.slice(1);
  }
  return (
    <div style={{height:'50px'}}>
       {  props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
        <strong>{capital(props.alert.type)}  </strong> : {props.alert.msg}
      </div>}
    </div>
   
  
  )
}
