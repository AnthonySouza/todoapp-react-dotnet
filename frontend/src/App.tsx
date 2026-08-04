import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo } from "./services/api";
import "./App.css";

import {
  Button,
  Container,
  Typography,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";

function App() {
  type Todo = {
    id: number;
    titulo: string;
    concluida: boolean;
  };

  const [todos, setTodos] = useState<Todo[]>([]);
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
      concluida: false,
    });

    setTitulo("");

    carregarTodos();
  }

  async function remover(id: number) {
    await deleteTodo(id);

    carregarTodos();
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Lista de Tarefas
      </Typography>

      <Button variant="contained" color="primary" onClick={adicionar}>
        Adicionar Tarefa
      </Button>
    </Container>
  );
}

export default App;
