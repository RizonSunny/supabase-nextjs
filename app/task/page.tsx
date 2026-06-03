import {createTask, getTasks, deleteTask, editTask, updateTask} from "./helper";
import CustomButton from "./DeleteButton";

export default async function task({ searchParams }: { searchParams: Promise<{edit?: string}>}) {

    const taskList = await getTasks();
    const { edit } = await searchParams;
    const editing = taskList?.find((t) => String(t.id) === edit);

    return(
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "1rem" }}>
            <h2>Task Manager CRUD</h2>
            <form action={ editing ? updateTask : createTask} key={editing?.id ?? "new"}>
                {editing && <input type="hidden" name="id" value={editing.id} />}
                <input
                    name="title"
                    defaultValue={editing?.title ?? ""}
                    type="text"
                    placeholder="Task Title"
                    style={{width: "100%", marginBottom: "0.5rem", padding: "0.5rem"}}
                />
                <textarea
                    name="description"
                    defaultValue={editing?.description ?? ""}
                    placeholder="Task Description"
                    style={{width: "100%", marginBottom: "0.5rem", padding: "0.5rem"}}
                />
                <button 
                    type="submit" style={{padding: "0.5rem 1rem"}}>
                    {editing? "Update" : "Add"} Task
                </button>
            </form>

            <ul style={{ listStyle: "none", padding: 0}}>
                {
                    taskList?.map((t, key ) => (
                        <li
                            key = {t.id}
                            style={{
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                                padding: "1rem",
                                marginBottom: "0.5rem"
                            }}
                        >
                            <div>
                                <h3>{t.title}</h3>
                                <p>{t.description}</p>
                                <div>
                                    <CustomButton style={{padding: "0.5rem 1rem", marginRight: "0.5rem"}} id={t.id} name="Edit" callback={editTask}/>
                                    <CustomButton id={t.id} name="Delete" callback={deleteTask} style={{padding: "0.5rem 1rem"}}/>
                                </div>
                            </div>

                        </li>
                    ))
                }
            </ul>

        </div>
    );
}