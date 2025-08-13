import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import Question from "./components/Question";
import { useState } from "react";

function Comprehension() {
  const [ques, setQues] = useState([]);
  const [queInput, setQueInput] = useState("");

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setQues((items) => {
        const oldIndex = items.findIndex((q) => q.id === active.id);
        const newIndex = items.findIndex((q) => q.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleInputKeyDown = (evt) => {
    if (evt.key === "Enter") {
      evt.preventDefault();
      handleAdd();
      evt.target.blur();
    }
  };

  const handleAdd = () => {
    if (queInput) {
      setQues((prev) => [
        ...prev,
        { id: crypto.randomUUID(), title: queInput, options: [] },
      ]);
    }
    setQueInput("");
  };

  return (
    <>
      {ques.length > 0 && (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={ques.map((q) => q.id)} strategy={verticalListSortingStrategy}>
            <div className="rounded-lg text-majorella font-medium flex flex-col gap-4">
              {ques.map((que) => (
                <Question key={que.id} id={que.id} title={que.title} options={que.options} setQues={setQues} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <div className="bg-white font-medium text-majorella p-2 rounded-lg flex justify-between gap-2 w-full flex-col sm:flex-row">
        <input
          type="text"
          placeholder="Add Question"
          value={queInput}
          onChange={(e) => setQueInput(e.target.value)}
          onKeyDown={handleInputKeyDown}
          className="rounded-lg outline-none grow p-2"
        />
        <span
          onClick={handleAdd}
          className="grow sm:grow-0 border-2 border-majorella hover:bg-neon text-white font-medium py-2 px-4 rounded-lg bg-majorella duration-150"
        >
          Add
        </span>
      </div>
    </>
  );
}

export default Comprehension;
