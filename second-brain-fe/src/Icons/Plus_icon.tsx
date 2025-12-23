import {  icon_size_varient } from "../Components/UI/Icoon-size"
import type { icon_intrface } from "../Components/UI/Icoon-size"


export const Plus= (props: icon_intrface)=>{

  
return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={icon_size_varient[props.size]}>
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>


}

