'use server'

import { revalidatePath } from "next/cache";
import { supabase } from "../superbase-client";
import { redirect } from "next/navigation";

async function createTask(formData: FormData) {
    const title = formData.get("title");
    const description = formData.get("description");

    console.log(title, description);
    const {error} = await supabase.from("tasks").insert({ 
        title: title,
        description: description

    }).single();

    if (error) {
        console.error("Error Adding task: ", error.message);
    }
    revalidatePath("/task");
}

async function getTasks() {
    const {error, data} = await supabase
        .from("tasks")
        .select("*")
        .order("created_at", {ascending: true});

    if(error) {
        console.error("error reading task", error.message);
    }

    return data;
}

async function deleteTask(formData: FormData) {
    const id = formData.get("id");
    console.log(formData);

    const {error} = await supabase
        .from("tasks")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Error deleting task: ", error.message);
    }
    revalidatePath("/task");
}


async function editTask(formData: FormData) {
    const id = formData.get("id");
    redirect(`/task?edit=${id}`);
}

async function updateTask(formData: FormData) {
    const id = formData.get("id");
    const title = formData.get("title");
    const description = formData.get("description");
    
    const {error} = await supabase
        .from("tasks")
        .update({title: title, description: description})
        .eq("id", id)

    if (error) console.error("Error updating task:", error.message);
    redirect("/task");
}




export { createTask, getTasks, deleteTask, editTask, updateTask};