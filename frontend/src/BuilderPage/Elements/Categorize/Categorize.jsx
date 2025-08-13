import { useState } from "react";
import Category from "./components/Category";
import Option from "./components/Option";
import {DndContext, DragOverlay, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, closestCorners, defaultKeyboardCoordinateGetter, useDraggable, useDroppable, useSensor, useSensors} from "@dnd-kit/core"

function Categorize() {

    const [cats, setCats] = useState([])
    const [catInput, setCatInput] = useState("")

    const [options, setOptions] = useState([])
    const [activeId, setActiveId] = useState(null)

    const handleClick = (evt) => {
        evt.preventDefault()
        let title = catInput
        if(title && cats.find(cat => cat.title == title) === undefined){
            setCats((prev) => ([...prev, {
                title: title,
                id: crypto.randomUUID()
            }]))
            setCatInput("")
        }else{
            alert("Please enter a unique category title")
        }
    }

    const handleKeyDown = (evt) => {
        const key = evt.key
        if(key == "Enter"){
            handleClick(evt)
            evt.target.blur()
        }
    }

    const handleDragStart = (evt) => {
        setActiveId(evt.active.id);
    }

    const handleDragEnd = (e) => {
        setActiveId(null)
        const {active, over} = e
        setOptions(prev => prev.map(opt => opt.id == active.id ? {...opt, catId: over.id} : opt))
    }

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(TouchSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: defaultKeyboardCoordinateGetter,
        })
    )

    return ( 
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd} collisionDetection={closestCenter} sensors={sensors}>
                <div className="bg-white rounded-lg text-majorella p-2 flex gap-4 flex-wrap">
                    {
                        cats.map(cat => <Category title={cat.title} id={cat.id} key={cat.id} setCats={setCats} options={options.filter(op => op.catId == cat.id)} setOptions={setOptions} activeId={activeId} />)
                    }
                    <div className="border-2 border-neon p-2 rounded-lg flex justify-between gap-2 w-full flex-col sm:flex-row">
                        <input type="text" name="category" id="category" value={catInput} onChange={(evt) => setCatInput(evt.target.value)} onKeyDown={handleKeyDown} placeholder="New Category"
                            className="outline-none grow rounded-lg"
                        />
                        <button onClick={handleClick} className="grow sm:grow-0 border-2 border-majorella hover:bg-neon text-white font-medium py-2 px-4 rounded-lg bg-majorella duration-150">Add</button> 
                    </div>
                </div>
                <DragOverlay>
                    {activeId ? 
                        <div className="bg-white text-majorella w-min text-nowrap p-2 pe-3 rounded-lg flex justify-between">
                            <div className="flex gap-2">
                                <span className="text-gray-300 cursor-grabbing">
                                    ||
                                </span>
                                <p>
                                    Drop Me!
                                </p>
                            </div>
                        </div>
                    : null}
                </DragOverlay>
        </DndContext>
     );
}

export default Categorize;