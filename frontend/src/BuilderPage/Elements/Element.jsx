import Categorize from "./Categorize/Categorize";
import Close from "./Close/Close";
import Comprehension from "./Comprehension/Comprehension";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Element({type, id, setElements, index}) {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})
    const style = {
        transition,
        transform: CSS.Transform.toString(transform)
    }
    const handleClose = (evt) => {
        evt.preventDefault()
        setElements((prev) => (prev.filter(ele => ele.id != id)));
    }
    return ( 
        <div  {...attributes} style={style} className="bg-majorella p-4 rounded-lg text-white flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
                <div {...listeners} ref={setNodeRef} className="grow cursor-grab flex items-center justify-between px-1">
                    {type}
                </div>
                <span className="cursor-pointer px-2" onClick={handleClose}>x</span>
            </div>
            <div className="flex flex-col p-2 gap-2 bg-white rounded-lg text-black">
                <label htmlFor="question" className="">Question {index+1}</label>
                <textarea name="question" id="question" rows="3" placeholder="Describe the question here" className="outline-none border-2 border-majorella rounded-lg p-2"></textarea>
            </div>
            {
                type == "Comprehension" ?
                <Comprehension/>:
                type == "Close" ?
                <Close/>:
                type == "Categorize" ?
                <Categorize/>:
                <></>
            }
        </div>
     );
}

export default Element;