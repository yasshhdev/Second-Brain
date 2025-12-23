
import { Twitter_icon } from "../../Icons/Twitter_icon"
import { Youtube_icon } from "../../Icons/Youtube_icon";

interface side_bar {

  
    Icon:any;
    text: String
}

export const Side_bar =({text}:side_bar)=>{

    return (
 
       <div >    
        <div className="cursor-pointer flex items-center justify-center p-3 gap-2 transition-all duration-500 text-gray-700  hover:bg-gray-200 ">

        <Twitter_icon/>
         {text}
        </div>

      <div className="cursor-pointer flex items-center justify-center  p-3 gap-2 text-gray-700 transition-all duration-500 hover:bg-gray-200">

        <Youtube_icon/>
         {"Youtube"}
        </div>

       </div>


    )
}