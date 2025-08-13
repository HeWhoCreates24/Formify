import { useState } from "react";
import Add from "./Add";
import {arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy} from "@dnd-kit/sortable"
import {DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, closestCorners, useSensor, useSensors} from "@dnd-kit/core"
import Element from "./Elements/Element";

function BuilderPage() {
    const [headerImage, setHeaderImage] = useState(null);
    const [elements, setElements] = useState([]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setHeaderImage(reader.result);
        };
        reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("submitted");
    };

    const handleDragEnd = (e) => {
        const {active, over} = e

        if(!over) return;

        if(active.id == over.id) return;

        setElements(prev => {
            const ogPos = prev.findIndex(e => e.id == active.id)
            const newPos = prev.findIndex(e => e.id == over.id)
            return arrayMove(prev, ogPos, newPos)
        })
    }

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(TouchSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    return ( 
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCenter} sensors={sensors}>
        <div className="min-h-screen p-4 md:p-8 text-pretty text-rich">
            <form action="#" method="post" enctype="multipart/form-data" onSubmit={handleSubmit} className="rounded-lg bg-white p-4 md:p-8 flex flex-col gap-4 lg:w-6/9 mx-auto">
                <label htmlFor="image" className="font-medium text-gray-500">Form Banner</label>
                <input type="file" id="image" name="image" accept="image/*" onChange={handleImageChange}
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
                <input type="text" name="title" id="title" placeholder="Title" className="text-2xl py-2 font-semibold focus:outline-none focus:ring-0" />
                <hr className="text-neon" />
                <SortableContext items={elements.map(e => e.id)} strategy={verticalListSortingStrategy}>
                    {
                        elements.map((e, index) => <Element id={e.id} type={e.type} key={e.id} setElements={setElements} index={index} />)
                    }
                </SortableContext>
                <Add types={["Categorize", "Close", "Comprehension"]} setElements={setElements} />
                <button className="border-2 border-majorella hover:bg-neon text-white font-medium py-2 px-4 rounded-lg bg-majorella duration-150" >Save</button>
            </form>
        </div>
        </DndContext>
     );
}

export default BuilderPage;