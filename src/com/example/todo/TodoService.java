package com.example.todo;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    private final TodoDAO todoDAO;

    public TodoService(TodoDAO todoDAO) {
        this.todoDAO = todoDAO;
    }

    public TodoModel create(TodoModel todo) {
        return todoDAO.save(todo);
    }

    public List<TodoModel> getAll() {
        return todoDAO.findAll();
    }

    public TodoModel getById(int id) {
        return todoDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found with id: " + id));
    }

    public TodoModel update(int id, TodoModel todo) {
        return todoDAO.update(id, todo)
                .orElseThrow(() -> new RuntimeException("Todo not found with id: " + id));
    }

    public void delete(int id) {
        boolean removed = todoDAO.deleteById(id);
        if (!removed) {
            throw new RuntimeException("Todo not found with id: " + id);
        }
    }
}
