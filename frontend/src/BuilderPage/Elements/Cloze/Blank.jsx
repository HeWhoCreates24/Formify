import { useDroppable } from "@dnd-kit/core";
import Option from "./Option";

function Blank({id, setWords, setOptions, options}) {
    const { isOver, setNodeRef } = useDroppable({ id });

    const opt = options.find(opt => opt.blankId == id)


    return ( 
        <div ref={setNodeRef}>
            {
                opt ?
                <Option id={opt.id} title={opt.title} key={opt.id} setOptions={setOptions} /> :
                <div className="p-4 border-2 border-neon rounded-lg w-16"></div>
            }
        </div>
     );
}

export default Blank;