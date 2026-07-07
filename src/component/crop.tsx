import React, {useState} from 'react';
export default function TaskList(){
    const[tasks,setTasks] = useState([
        {id: "t1",text:"buy milk"},
        {id: "t2",text:"Walk the Dog"},
        {id: "t3",text:"Clean the room"}
    ]);

    return(
        <div>
            <h2> My Tasks</h2>
            <ul>
                {tasks.map(tasks =>(

                    <li key={tasks.id}>
                        {tasks.text}
                        <button onClick={()=> setTasks(tasks.filter( t=>t.id !==tasks.id))}>
                            delete
                        </button>

                    </li>
                ))}
            </ul>
        </div>
    )

}
