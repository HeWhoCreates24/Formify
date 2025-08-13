import { useDraggable } from "@dnd-kit/core";

function Option({title, id, catId, setOptions, activeId}) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });
    const style = {
        opacity: activeId == id ? "0%" : "100%",
        width: activeId == id ? "0%" : "100%"
    }
    const handleClose = (evt) => {
        setOptions((prev) => {
            return prev.filter(op => op.id != id)
        })
    }
    return ( 
        <div ref={setNodeRef} style={style} {...attributes} className="bg-white w-full p-2 rounded-lg flex justify-between duration-150 overflow-hidden">
            <div className="flex gap-2 grow min-w-16 overflow-hidden rounded-lg">
                <span  {...listeners} className="text-gray-300 cursor-grab">
                    ||
                </span>
                <p>
                    {title}
                </p>
            </div>
            <span onClick={handleClose} className="cursor-pointer px-2">x</span>
        </div>
     );
}

export default Option;