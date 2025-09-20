import React,{useState} from "react";

 function counter(){
   const [count,setCount] = useState(0)
   const increment =() =>{
    sedtCount(count+1)
   }

   return{
    <div>
    <h1><counter:{count}/></h1>
    <button onClick={increment}>Increment</button>   
    </div>
   }
 }
 export default counter