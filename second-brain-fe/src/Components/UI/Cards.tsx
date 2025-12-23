// import axios from "axios"

import { Delete_icon } from "../../Icons/Delete_icon"
import { Share_icon } from "../../Icons/Share_icon"
import { Twitter_icon } from "../../Icons/Twitter_icon"
import { Youtube_icon } from "../../Icons/Youtube_icon"
import { Embeded_links } from "./Embed_links"
import axios from "axios"

// import { LINKS } from "../../Backend_links.tsx/Links"

interface cared_types {
    title:string,
    url:string
    onDelete:any;
    type:string
}

export const Cards = ({title,url,onDelete,type} : cared_types)=>{

        async function Dlete_card(){

          const deleted = await axios.post("http://localhost:3000/delete-content",{
            title
          },{
            headers:{
      
              token:localStorage.getItem("token")
            }
          });

          if(deleted.status===200){

            onDelete();
            alert("Content deletred successfully")
          }
        
        }



    return <div className=" mt-10 border rounded-md shadow-2xl w-72">

   <div className="flex  shadow-gray-500 mt-3 ml-3 justify-between">

     <div className="flex gap-2 text-zinc-600 items-center ">

               {type=="youtube" ? <Youtube_icon/> : <Twitter_icon/>}
               
               <div className="font-bold text-lg">{title}</div>

     </div>
     <div className="flex items-center justify-end gap-2 text-zinc-700 mr-3">
              <Share_icon size="md" onclick={async ()=>{
              const res = await axios.post("http://localhost:3000/genrate-link",{
                   "dowant": true
              },{
              headers:{
                token:localStorage.getItem("token")
              }
              })

            if (res.status===200){
              console.log(res.data)
              const share_link = res.data.Link;
              
              alert(share_link)
            }
              

      }}/>
              <Delete_icon onClick_svg={Dlete_card}/>
     </div>
     
    
   </div>

<Embeded_links url={url} />

  </div>
 
}