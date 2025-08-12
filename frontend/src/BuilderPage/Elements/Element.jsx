import Categorize from "./Categorize";
import Close from "./Close";
import Comprehension from "./Comprehension";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Element({type, id}) {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})
    const style = {
        transition,
        transform: CSS.Transform.toString(transform)
    }
    return ( 
        <div ref={setNodeRef} {...attributes} {...listeners} style={style} className="bg-majorella p-4 rounded-lg text-white flex justify-between">
            {
                type == "Comprehension" ?
                <Comprehension/>:
                type == "Close" ?
                <Close/>:
                type == "Categorize" ?
                <Categorize/>:
                <></>
            }
            <p>{id}</p>
        </div>
     );
}

export default Element;