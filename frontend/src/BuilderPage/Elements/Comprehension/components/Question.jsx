import Option from "./Option";
import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Question({ id, title, options, setQues }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition
    };

    const handleInputChange = (evt) => {
        setQues((prev) => prev.map(que =>
            que.id === id ? { ...que, title: evt.target.value } : que
        ));
    };

    const handleInputKeyDown = (evt) => {
        if (evt.key === "Enter") {
            evt.preventDefault();
            evt.target.blur();
        }
    };

    const [optInput, setOptInput] = useState("");

    const handleOptInputChange = (evt) => {
        setOptInput(evt.target.value);
    };

    const handleOptInputKeyDown = (evt) => {
        if (evt.key === "Enter") {
            evt.preventDefault();
            evt.target.blur();
            handleAdd();
        }
    };

    const handleAdd = () => {
        if (optInput) {
            setQues((prev) => prev.map(que =>
                que.id === id
                    ? { ...que, options: [...que.options, { id: crypto.randomUUID(), title: optInput }] }
                    : que
            ));
            setOptInput("");
        }
    };

    const handleClose = () => {
        setQues((prev) => prev.filter(que => que.id !== id));
    };

    return (
        <div ref={setNodeRef} style={style} className="flex flex-col gap-2 p-2 bg-white rounded-lg">
            <div className="flex gap-2 p-2 bg-salt rounded-lg">
                <span {...attributes} {...listeners} className="cursor-grab text-gray-400">||</span>
                <input
                    type="text"
                    value={title}
                    onChange={handleInputChange}
                    onKeyDown={handleInputKeyDown}
                    className="outline-none grow"
                />
                <span onClick={handleClose} className="ms-auto cursor-pointer">x</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {options.map(opt => (
                    <Option qId={id} id={opt.id} key={opt.id} title={opt.title} setQues={setQues} />
                ))}
            </div>
            <div className="flex items-center p-2">
                <input
                    type="text"
                    value={optInput}
                    onChange={handleOptInputChange}
                    onKeyDown={handleOptInputKeyDown}
                    placeholder="Add Options"
                    className="outline-none grow"
                />
                <span onClick={handleAdd} className="cursor-pointer">Add</span>
            </div>
        </div>
    );
}

export default Question;
