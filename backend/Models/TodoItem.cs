namespace TodoApp.Models;

public class TodoItem
{
    public int Id { get; set; }
    public string Titulo { get; set; } = "";
    public bool Concluida { get; set; }
}