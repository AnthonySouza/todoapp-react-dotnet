using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApp.Data;
using TodoApp.Models;

namespace TodoApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    private readonly TodoContext _context;

    public TodoController(TodoContext context)
    {
        _context = context;
    }


    // GET: api/todo
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TodoItem>>> GetTodos()
    {
        return await _context.TodoItems.ToListAsync();
    }


    // GET: api/todo/1
    [HttpGet("{id}")]
    public async Task<ActionResult<TodoItem>> GetTodo(int id)
    {
        var todo = await _context.TodoItems.FindAsync(id);

        if (todo == null)
            return NotFound();

        return todo;
    }


    // POST: api/todo
    [HttpPost]
    public async Task<ActionResult<TodoItem>> CreateTodo(TodoItem todo)
    {
        _context.TodoItems.Add(todo);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetTodo),
            new { id = todo.Id },
            todo
        );
    }


    // PUT: api/todo/1
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTodo(int id, TodoItem todo)
    {
        if (id != todo.Id)
            return BadRequest();

        _context.Entry(todo).State = EntityState.Modified;

        await _context.SaveChangesAsync();

        return NoContent();
    }


    // DELETE: api/todo/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTodo(int id)
    {
        var todo = await _context.TodoItems.FindAsync(id);

        if (todo == null)
            return NotFound();

        _context.TodoItems.Remove(todo);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}