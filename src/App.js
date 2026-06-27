
import React , {useState} from 'react'
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';


function App() {
    const [mode,setMode] = useState(`light`);
    const [alert , setAlert] = useState(null);
    
    const showAlert = (message,type) => {
        setAlert({
            msg : message ,
            type : type
        })
        setTimeout(() => {
            setAlert(null);
        }, 2000);
    }
    // const removeBodyClass = () =>{
    //     document.body.classList.remove('bg-light')
    //     document.body.classList.remove('bg-dark')
    //     document.body.classList.remove('bg-warrning')
    //     document.body.classList.remove('bg-danger')
    //     document.body.classList.remove('bg-success')
    // }
    const toggleMode = (cls) => {
        
        document.body.classList.add('bg-'+cls)
        if(mode === 'light'){
           setMode('dark')
           document.body.style.backgroundColor = '#042743';
           showAlert("Dark mode has been enabled" , "success")
        //    document.title="Textutils - Dark Mode"
        }else {
            setMode('light')
            document.body.style.backgroundColor = 'white';
            showAlert("Light mode has been enabled" , "success")
            // document.title="Textutils - Light Mode"
    }
    }
    
return (
    <>
  
<Navbar title="TextUtilis" aboutText="About" mode={mode} toggleMode={toggleMode}/>
<Alert alert={alert}/>
<div className="container my-3">
    <TextForm showAlert={showAlert} heading="Enter the text to analyize" mode={mode} />  
</div>
    



</>
);

}
export default App;
 