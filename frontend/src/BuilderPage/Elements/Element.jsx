import { useState } from "react";
import Categorize from "./Categorize/Categorize";
import Cloze from "./Cloze/Cloze";
import Comprehension from "./Comprehension/Comprehension";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Element({type, id, setElements, index}) {
    const [headerImage, setHeaderImage] = useState(null)
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})
    const style = {
        transition,
        transform: CSS.Transform.toString(transform)
    }
    const handleClose = (evt) => {
        evt.preventDefault()
        setElements((prev) => (prev.filter(ele => ele.id != id)));
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setHeaderImage(reader.result);
        };
        reader.readAsDataURL(file);
        }
    }
    return ( 
        <div  {...attributes} style={style} className="bg-majorella p-4 rounded-lg text-white flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center justify-between gap-1">
                <div {...listeners} ref={setNodeRef} className="grow cursor-grab flex items-center justify-between px-1">
                    {type}
                </div>
                <span className="cursor-pointer px-2" onClick={handleClose}>x</span>
            </div>
            <div className="flex flex-col p-2 gap-2 bg-white rounded-lg text-black overflow-hidden text-nowrap">
                <label htmlFor="question" className="">Question {index+1}</label>
                    <input type="file" id={`image${index}`} name={`image${index}`} accept="image/*" onChange={handleImageChange}
                        placeholder="Header Image"
                        className="h-40 rounded-lg border-2 border-dashed border-majorella p-4 hover:border-solid hover:bg-neon hover:text-white duration-150 text-majorella font-medium hover:brightness-70"
                        style={{
                            backgroundImage: headerImage ? `url(${headerImage})` : "none",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            borderStyle: headerImage ? "none" : "auto",
                            color: headerImage? "transparent" : "auto",
                            filter: headerImage ? "" : "contrast(100%)"
                        }}
                    />
                <textarea name="question" id="question" rows="3" placeholder="Describe the question here" className="outline-none border-2 border-majorella rounded-lg p-2"></textarea>
            </div>
            {
                type == "Comprehension" ?
                <Comprehension qId={id}/>:
                type == "Cloze" ?
                <Cloze qId={id}/>:
                type == "Categorize" ?
                <Categorize qId={id}/>:
                <></>
            }
        </div>
     );
}

export default Element;