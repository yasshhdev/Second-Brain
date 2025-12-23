import { useRef, useState } from "react";
import { Button } from "./Button";
import { Input_box } from "./Input_box";
import axios, { AxiosError } from "axios";
import { LINKS } from "../../Backend_links.tsx/Links";

interface content_type{
    open:boolean;
    onClose:  ()=> void;
}

export const AddContentModal = ({open , onClose}: content_type) =>{

    const Titleref = useRef<HTMLInputElement>(null)
    const Linkref = useRef<HTMLInputElement>(null)
   
 
    enum ContentType  {

        Youtube = "youtube",
         Twitter = "Twitter"

    }
     const [type, setType] = useState(ContentType.Youtube)

    async function  Add_content() {

      

      const title = Titleref.current?.value;
      const link = Linkref.current?.value;

      try {
           const res =await axios.post(LINKS.CONTENT,{
    
        title, 
        link,
        type
      },{
        headers :{
            token : localStorage.getItem("token")
        }
      })
      if(res.status===200){
   
        onClose();
      }
      }catch (error)
    {
        const err = error as AxiosError;
        if (err.response?.status===401){alert ("Jwt token must be provided")} 
        else if (err.response?.status===402) {alert ("Permission is not granted to this token/user - unable to decrept token could be wrong token")}
    }
 

        
    }


    if (!open) {return null}
    
    
    return (

        <div className="inset-0 fixed bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
        
            <div className="bg-white rounded-2xl w-80 relative p-6">

               <button className="absolute top-3 right-3 text-gray-600 hover:text-gray-950 hover:cursor-pointer" onClick={onClose}>
                ✕
                </button>

                <h2 className="text-xl font-bold flex justify-center">Add Component</h2>

                <div className="flex flex-col mt-5 justify-center items-center">
           
              
                <Input_box  type="text" placeholder="Title" ref={Titleref}/>
                <Input_box  type="text" placeholder="Link" ref={Linkref}/>
                <div className="flex gap-2 p-3 " >

                    <Button text={"Youtube"} size="md" varient={type === ContentType.Youtube ? "primary":"secondary"} onClick={()=>{setType(ContentType.Youtube)}}/>  
               <Button text={"Twitter"} size="md" varient={type === ContentType.Twitter ? "primary":"secondary"} onClick={()=>{setType(ContentType.Twitter)}}/>
                </div>
                      
                 
                </div>

                    <div className="flex justify-center">
                         <Button varient="primary" text="Submit" onClick={Add_content} size="md"/>
                    </div>

            </div>

        </div>




    )

}