function Option({qId, id, title, setQues}) {

    const handleClose = (evt) => {
        setQues((prev) => (prev.map(que => {
            if(que.id != qId){
                return que
            }else{
                return {
                    ...que,
                    options: que.options.filter(opt => opt.id != id)
                }
            }
        })))
    }

    return ( 
        <div className="flex items-center gap-1 p-1 pe-3 bg-neon text-white rounded-lg min-w-16 grow">
            <input type="radio" name={qId} id={id} value={title} className="m-2 accent-neon"/>
            <label htmlFor={id} className="grow">{title}</label>
            <span onClick={handleClose} className="cursor-pointer">x</span>
        </div>
     );
}

export default Option;