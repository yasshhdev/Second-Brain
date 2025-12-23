
import '../App.css'
import { Cards } from '../Components/UI/Cards'
import { Button } from '../Components/UI/Button'
import { Plus } from '../Icons/Plus_icon'
import { Share_icon } from '../Icons/Share_icon'
import { AddContentModal } from '../Components/UI/Create-content-modal'
import { useEffect, useState } from 'react'
import { Side_bar } from '../Components/UI/SideBar'
import { Twitter_icon } from '../Icons/Twitter_icon'
import { Brain_icon } from '../Icons/Brain_icon'
import { useContents } from '../Components/UI/hooks'
import axios from 'axios'


export function DashBoard() {

   const [trigger,setTrigger] = useState(1);
   const [open , settoOpen] = useState(false);

   const {contents,refresh} = useContents();

   useEffect(()=>{refresh();},[open,trigger])


  return (
<div>
   <div  className=" fixed border shadow-2xl border-gray-600 w-44 inset-0  ">

     <div className='cursor-pointer flex items-center mt-10 mb-10 gap-2 ml-3 text-lg font-bold '>
      <Brain_icon/>
      Second Brain
      </div>
    <Side_bar text={"Twitter"} Icon={<Twitter_icon/>}/>
      
</div>
 
<div className='min-h-screen p-2 bg-gray-100 ml-44 flex flex-col'>




  <div > {/*  // Upper horizontal div containing button on end with inside */}
     <div className='flex sticky top-0 right-0 gap-2 justify-end mr-22 bg-gray-100 py-4 z-10'>
        
      <Button text={"Add content"} size={"md"} onClick={()=>{settoOpen(true)}} endIcon={""} startIcon={<Plus size={"md"}/>} varient="primary"/> 
      <Button text={"Share Brain"} size={"md"} onClick={async ()=>{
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
              

      }} endIcon={""} startIcon={<Share_icon size={"md"}/>} varient="secondary"/>
      </div>
  </div>
  


  <div className='flex gap-7 ml-5  items-start flex-wrap mt-10' >



{contents.map(({link,title,type})=><Cards title={title} type={type} url={link} onDelete={()=>setTrigger(prev=>prev+1)}/>)}



</div>
 

              <AddContentModal 
              open={open}
              onClose={()=>settoOpen(false)} 
              />

    
     </div>
</div>
  )
}





