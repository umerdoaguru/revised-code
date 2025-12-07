import React from 'react'
import axios from 'axios'
import { useEffect } from 'react';
import { useState } from 'react';

const App  = ()=>{
  const [userData, setUserData] = useState([]);

const fetchUserData = async() =>{
  try{
 const res = await axios.get('http://localhost:9000/api/user-data');
  setUserData(res.data);
  console.log(userData);
  }catch(error){
console.error("Error",error);
  }

 
}

useEffect( () =>{
fetchUserData();

},[])
return(
  <>
  <div>Hello</div>
<ul>
  { userData.map( user =>(
<li>
{user.name}
  
</li> 


  )



  )

   
  }


</ul>
  </>

);

}
export default App;