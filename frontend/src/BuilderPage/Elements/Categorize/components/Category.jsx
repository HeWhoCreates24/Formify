import { useState } from "react";
import Option from "./Option";
import { useDroppable } from "@dnd-kit/core";

function Category({title, id, setCats, options, setOptions, activeId}) {
    if(!title){
        alert("please set valid and unique title")
    }

    const { isOver, setNodeRef } = useDroppable({ id });

    const [optInput, setOptInput] = useState("")
    const handleClose = (evt) => {
        evt.preventDefault()
        setOptions((prev) => (prev.filter(opt => opt.catId != id)))
        setCats((prev) => (prev.filter(cat => cat.id != id)))
    }
    const handleChange = (evt) => {
        evt.preventDefault()
        if(evt.target.id == "title"){
            const newTitle = evt.target.value
            setCats((prev) => {
                return prev.map(cat => cat.id == id ? {...cat, title: newTitle} : cat)
            })
        }else if(evt.target.id == "option"){
            setOptInput(evt.target.value)
        }
    }
    const handleKeyDown = (evt) => {
        const key = evt.key
        if(evt.target.id == "title"){
            if(key == "Enter"){
                handleChange(evt)
                evt.target.blur()
            }
        }else if(evt.target.id == "option"){
            if(key == "Enter"){
                setOptions((prev) => {
                    return [...prev, {
                        title:optInput,
                        id: crypto.randomUUID(),
                        catId: id
                    }]
                })
                evt.target.blur()
                setOptInput("")
            }
        }
    }

    const handleClick = (evt) => {
        evt.preventDefault()
        setOptions((prev) => {
            return [...prev, {
                title:optInput,
                id: crypto.randomUUID(),
                catId: id
            }]
        })
        setOptInput("")
    }

    return ( 
        <div ref={setNodeRef} className="bg-neon p-2 rounded-lg flex flex-col justify-end items-stretch max-w-full overflow-hidden gap-2 grow text-nowrap duration-150">
            {
                options.map(op => (
                    <Option title={op.title} id={op.id} key={op.id} catId={op.catId} setOptions={setOptions} activeId={activeId} />
                ))
            }
            <div className="bg-white p-2 rounded-lg flex items-center justify-between gap-2 overflow-hidden">
                <input onChange={handleChange} onKeyDown={handleKeyDown} value={optInput} type="text" name="option" id="option" placeholder="Add Options"
                    className="outline-none grow min-w-16"
                />
                <button onClick={handleClick} className="font-medium cursor-pointer">Add</button>
            </div>
            <div className="text-white flex items-center justify-between px-1 gap-4">
                <input type="text" name="title" id="title" value={title} onChange={handleChange} onKeyDown={handleKeyDown} className="outline-none min-w-16" />
                <button onClick={handleClose} className="cursor-pointer px-2">x</button>
            </div>
        </div>
     );
}

export default Category;