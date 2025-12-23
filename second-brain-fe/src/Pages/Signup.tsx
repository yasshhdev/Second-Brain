import { useRef } from "react"
import { Button } from "../Components/UI/Button"
import { Input_box } from "../Components/UI/Input_box"
import {LINKS} from "../Backend_links.tsx/Links";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export const Signup = ()=>{

    const navigate = useNavigate();
    const Usernameref =  useRef<HTMLInputElement>(null); // useRef is simpley an refrence Obvject of react that why we have to pass its type as react.RefObject component prop
    const Passwordref =  useRef<HTMLInputElement>(null); // HTML_inputElement will help typescript to knwo that this useRef is an input ele. of html so we can access .value,.focus etc fucntion on it 

    async function Clicked (){

    try {

        const res = await axios.post(LINKS.SIGNUP , {
        username:Usernameref.current?.value,
        password:Passwordref.current?.value
       })
       
       if (res.status === 200) {
    
     navigate("/signin");
      alert("Signed up successfully!");
    }}catch(err) {return alert("Error while siging up")}
       
}
       
   

   
    return (

       //inset-0 fixed bg-black/50 backdrop-blur-sm flex justify-center items-center z-50

        <div className="h-screen w-screen  bg-black/50 flex items-center justify-center  ">
         
         <div  className="bg-amber-50  rounded-md broder-1  w-60 flex flex-col justify-center  ">

           <h2 className="text-2xl font-bold text-gray-700 justify-center flex ">Sign Up</h2>


            <Input_box type="text" placeholder="Username" ref={Usernameref}/>
            <Input_box type="password" placeholder="password" ref={Passwordref}/>

            
            <div className="flex items-center justify-center mb-4">
                     <Button varient="primary" text="Submit" size="md" onClick={Clicked}/>
            </div>
    
           
 
         </div>

        </div>



    )


}