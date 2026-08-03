const API_URL = "http://localhost:8080/api";

export async function getTodos() {
    const response = await fetch(`${API_URL}/todo`);

    if (!response.ok) {
        throw new Error("Erro ao buscar tarefas");
    }

    return await response.json();
}


export async function createTodo(todo) {
    const response = await fetch(`${API_URL}/todo`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
    });

    if (!response.ok) {
        throw new Error("Erro ao criar tarefa");
    }

    return await response.json();
}


export async function deleteTodo(id) {
    const response = await fetch(`${API_URL}/todo/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Erro ao remover tarefa");
    }
}