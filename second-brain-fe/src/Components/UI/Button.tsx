interface props {

    text:string,
    varient:"primary" | "secondary",
    size: "sm" | "md" | "lg";
    endIcon?: any,
    onClick?:()=>void,
    startIcon?:any
    
}

const verify_varient= {
    primary: "bg-[var(--purple-600)] text-white", 
    secondary :"bg-[var(--purple-300)] text-[var(--purple-600)]"
}

const verify_size = {
    sm :"text-sm py-1 px-2",
    md: "text-md py-2 px-4",
    lg:"text-lg  py-4 px-8"
}

const deafult_style = "rounded-md p-5 cursor-pointer flex items-center mt-10"
export const Button = (prop:props)=>{


    return <button className={`${deafult_style} ${verify_size[prop.size]} ${verify_varient[prop.varient]}`}
     onClick={prop.onClick}>{prop.startIcon ? <div  className="pr-2" >{prop.startIcon}</div> : null}{prop.text}{prop.endIcon ? <div className="pl-2" >{prop.endIcon}</div> : null}</button>

}

