
import Navbar from'./components/Navbar';
import Section from './components/Section';
import{sectionData}from'./constants/index.js';

import"./App.css";
import { useEffect, useState } from "react";
import'./STYLE/loader.css';


function App(){
  const[loader, setLoader]=useState(true)
  const[ users, setUsers]=useState([]);
  .then((response)=>response.json())//JSON--->javascript object
  
  useEffect(()=>
    fetch("https://fakestoreapi.com/products")
  .then((data)=>{
    setUsers(data)
    .catch((err)=>console.error(err))
    .finally(()=>setLoader(false))
  })
)};

  //object.arrray-->console
    ////const{year, setYear}=useState("-1")//underfined
    //getCard(sectionData)
    //`dsdvsd $(sectionData)
    ///console.log(sectionData)
  

     ///1.HTTP 208--->https://fakestoreapi.com/products
     //2.HTTP 404--->https://fakestoreapi.com/products
     //3.NO response->https://fakestoreapi.com/products



  {///return(
    //<div>
      //<Navbar/>
    //<Section datatype={sectionData} number={2025}/>
      
        //<h1 style ={{textAlign:"center"}}>{year}</h1>
        //<button onClick={()=>setYear(year-1)} style={{fondSize:"2rem",padding:"1rem"}}>+</button>
        //</div>
 // );
//};
}
<ol>
 export default App
  function App() {
  return(
    <div className='container'>
      <header className='header'>
        <h1></h1>
      </header>

    </div>
  )
  
 }

</ol>


export default App