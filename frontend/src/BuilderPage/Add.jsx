import { useState } from "react";
import Element from "./Elements/Element";

function Add({types, setElements}) {
    const [isAdding, setIsAdding] = useState(false)
    const handleAdd = (e) => {
        e.preventDefault();
        if(isAdding){
            let type = e.target.value
            if(type){
                setElements((elements) => ([...elements, {
                    type: type,
                    id: crypto.randomUUID()
                }]))
            }
        }
        setIsAdding((isAdding) => (!isAdding))
    }
    return (  
            !isAdding ? 
            <button onClick={handleAdd} className="border-2 border-dashed border-majorella text-majorella font-medium py-5 px-4 rounded-lg hover:border-solid hover:bg-majorella hover:text-white duration-150 flex justify-center items-center">Add</button> :
            <div className="border-2 border-majorella font-medium p-2 rounded-lg border-solid bg-majorella duration-150 flex justify-start items-center gap-2">
            {
                types.map(type => (
                    <button onClick={handleAdd} value={type} className="p-3 rounded-lg hover:bg-white bg-majorella hover:text-majorella text-white duration-150">
                        {type}
                    </button>
                ))
            }
            <button onClick={handleAdd} className="p-3 rounded-lg hover:bg-white bg-majorella hover:text-majorella text-white duration-150 ms-auto">Cancel</button>
            </div>
     );
}

export default Add;