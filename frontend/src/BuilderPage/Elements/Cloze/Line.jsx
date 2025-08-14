import { useState } from "react";
import Option from "./Option";
import Blank from "./Blank";
import { closestCenter, DndContext, DragOverlay, useDroppable } from "@dnd-kit/core";

function Line({ id, str, options, setOptions, setLines}) {
    const [optInput, setOptInput] = useState("")
    const [words, setWords] = useState(str.split(" ").map(s => {
        if(s == "___"){
            return {
                id: crypto.randomUUID(),
                isBlank: true
            }
        }else{
            return {
                isBlank: false,
                value: s
            }
        }
    }))
    const handleInputKeyDown = (evt) => {
        if(evt.key == "Enter"){
            evt.preventDefault()
            if(evt.target.value && options.find(opt => opt.title == optInput) == undefined){
                setOptions(prev => {
                    return [...prev, {
                        id: crypto.randomUUID(),
                        title: optInput,
                        lineId: id,
                        blankId: null
                    }]
                })
            }
            evt.target.blur()
            setOptInput("")
        }
    }
    const handleInputChange = (evt) => {
        setOptInput(evt.target.value)
    }
    const handleDragEnd = (evt) => {
        const {active, over} = evt

        if(!over) return;

        if(active.id == over.id) return;

        setOptions((prev) => (prev.map(opt => {
            if(opt.id == active.id){
                return {
                    ...opt,
                    blankId: over.id
                }
            }else if(opt.blankId == over.id){
                return {
                    ...opt,
                    blankId: null
                }
            }else{
                return opt
            }
        })))
    }
    const handleClose = (evt) => {
        setLines((prev) => (prev.filter(line => line.id != id)))
    }
    return ( 
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCenter}>
            <div className="bg-white p-4 rounded-lg flex flex-col gap-2 duration-150">
                <div className="flex items-center gap-2">
                    {
                        words.map(word => (
                            word.isBlank ?
                            <Blank id={word.id} key={word.id} setWords={setWords} options={options} setOptions={setOptions}/>:
                            <>{word.value + " "}</>
                        ))
                    }
                    <span onClick={handleClose} className="ms-auto cursor-pointer p-1 self-start">x</span>
                </div>
                <div className="flex gap-2 flex-wrap text-nowrap">
                    {
                        options.map(opt => {
                            if(opt.lineId == id && opt.blankId == null){
                                return <Option id={opt.id} title={opt.title} key={opt.id} setOptions={setOptions} />
                            }
                        })
                    }
                    <input type="text" value={optInput} onKeyDown={handleInputKeyDown} onChange={handleInputChange}
                    className="py-2 px-3 rounded-lg min-w-16 grow-2 outline-none" placeholder="Add Option" />
                </div>
            </div>
        </DndContext>
     );
}

export default Line;