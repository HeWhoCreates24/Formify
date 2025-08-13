import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

function Option({title, id, setOptions}) {

    const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });
    const style = {
        transform: CSS.Translate.toString(transform),
    }

    const handleClose = (evt) => {
        setOptions(prev => {
            return prev.filter(opt => opt.id != id)
        })
    }

    return ( 
        <div ref={setNodeRef} style={style} {...attributes} className="bg-neon text-white py-2 px-3 rounded-lg grow-1 flex justify-center gap-2 max-w-full">
            <span {...listeners} className="font-normal text-gray-300 cursor-grab">||</span>
            <p className="overflow-hidden grow">
                {title}
            </p>
            <span onClick={handleClose} className="font-normal cursor-pointer">x</span>
        </div>
     );
}

export default Option;