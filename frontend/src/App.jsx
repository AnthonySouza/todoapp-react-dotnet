import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo } from "./services/api";
import "./App.css";


function App() {

  const [todos, setTodos] = useState([]);
  const [titulo, setTitulo] = useState("");


  async function carregarTodos() {
    const dados = await getTodos();
    setTodos(dados);
  }


  useEffect(() => {
    carregarTodos();
  }, []);


  async function adicionar() {

    if (!titulo.trim()) return;


    await createTodo({
      titulo,
      concluida: false
    });


    setTitulo("");

    carregarTodos();
  }


  async function remover(id) {

    await deleteTodo(id);

    carregarTodos();
  }


  return (
    <div>

      <h1>
        Minha Lista de Tarefas
      </h1>


      <input
        value={titulo}
        onChange={(e)=>setTitulo(e.target.value)}
        placeholder="Nova tarefa"
      />


      <button onClick={adicionar}>
        Adicionar
      </button>


      <ul>

        {todos.map(todo => (

          <li key={todo.id}>

            {todo.titulo}

            <button 
              onClick={() => remover(todo.id)}
            >
              Excluir
            </button>

          </li>

        ))}

      </ul>


    </div>
  )
}


export default App;