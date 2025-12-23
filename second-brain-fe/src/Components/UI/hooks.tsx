import axios from "axios"
import { LINKS } from "../../Backend_links.tsx/Links";
import { useState } from "react";


export  function useContents (){


    const [contents, setContents]= useState([]);



     function refresh (){
            console.log("Component rendered");

          const just_call = async ()=>{
        const res = await axios.get(LINKS.GET_CONTENT, {
            headers:{
                token:localStorage.getItem("token")
            }
        });
        setContents(res.data.content)
       }
       just_call ();
     }



    // useEffect(()=>{

    //  refresh()
 

    //  let interval = setInterval(()=>{refresh()},10*1000)

    //  return ()=>{
    //     clearInterval(interval);
    //  }
        
    // },[]);


    return {contents,refresh};


}