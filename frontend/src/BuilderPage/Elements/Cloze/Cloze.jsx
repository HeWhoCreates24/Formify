import { useState } from "react";
import Line from "./Line";

function Cloze({qId}) {
    const [lines, setLines] = useState([])
    const [options, setOptions] = useState([])

    const [strInput, setStrInput] = useState("")
    const handleInputKeyDown = (evt) => {
        if(evt.key == "Enter"){
            evt.preventDefault()
            if(strInput){
                setLines((prev) => {
                    return [...prev, {
                        id: crypto.randomUUID(),
                        str: strInput
                    }]
                })
            }
            evt.target.blur()
            setStrInput("")
        }
    }
    const handleInputChange = (evt) => {
        setStrInput(evt.target.value)
    }
    const handleDoneClick = (evt) => {
        evt.preventDefault()
        if(strInput){
            setLines((prev) => {
                return [...prev, {
                    id: crypto.randomUUID(),
                    str: strInput
                }]
            })
        }
        evt.target.blur()
        setStrInput("")
    }
    const handleInsertBlank = (evt) => {
        evt.preventDefault()
        setStrInput((prev) => (prev+" ___ "))
        evt.target.previousElementSibling.focus()
    }

    return ( 
        <div className="rounded-lg text-majorella font-medium flex flex-col gap-4">
            {
                lines.map(line => (
                    <Line str={line.str} id={line.id} key={line.id} options={options} setOptions={setOptions} setLines={setLines} />
                ))
            }
            <div className="bg-white border-2 border-neon p-2 rounded-lg flex justify-between gap-2 w-full flex-col sm:flex-row">
                <input type="text" name="str" id="str" placeholder="Add Line"
                onKeyDown={handleInputKeyDown} onChange={handleInputChange} value={strInput}
                className="rounded-lg outline-none grow p-2" />
                <button onClick={handleInsertBlank} className="grow sm:grow-0 border-2 border-majorella hover:bg-neon text-white font-medium py-2 px-4 rounded-lg bg-majorella duration-150 text-nowrap overflow-hidden">Insert Blank</button>
                <button onClick={handleDoneClick} className="grow sm:grow-0 border-2 border-majorella hover:bg-neon text-white font-medium py-2 px-4 rounded-lg bg-majorella duration-150 overflow-hidden">Done</button>
            </div>
        </div>
     );
}

export default Cloze;