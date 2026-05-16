import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import '../App.css';
import { CiCircleCheck } from "react-icons/ci";
function Todo({ todo, onRemoveTodo, onUpdateTodo }) {
    const { id, content } = todo;
    const [editable, setEditable] = useState(false);
    const [newTodo, setNewTodo] = useState(content);

    const removeTodo = () => {
        onRemoveTodo(id);
    }
    const updateTodo = () => {
        const request = {
            id: id,
            content: newTodo
        }
        onUpdateTodo(request);
        setEditable(false);
    }
    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', border: '1px solid lightgrey', padding: '10px', marginTop: '10px' }}>
            <div>
                {
                    editable ? <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} style={{ width: '380px' }}
                        type="text" className='todo-input' /> : content
                }
            </div>
            <div><IoIosRemoveCircle className='todo-icons' onClick={removeTodo} />

                {
                    editable ? <CiCircleCheck className='todo-icons' onClick={updateTodo} /> : <MdEdit className='todo-icons' onClick={() => setEditable(true)} />
                }

            </div>
        </div>
    )
}

export default Todo