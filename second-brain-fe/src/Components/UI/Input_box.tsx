type InputBoxProps = {
  type: string;
  placeholder: string;
  ref: React.RefObject<HTMLInputElement | null>;
};




export const Input_box = ({type,ref,placeholder}:InputBoxProps)=>{

    return (

        <div> 
     <input type={type} placeholder={placeholder}  ref={ref} className="p-2 border rounded-2xl m-3 ml-5 "/>
 
       </div>
       


    )

}