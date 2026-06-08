package com.example.todo;

import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;

@Repository
public class TodoDAO {

    private final List<TodoModel> store = new ArrayList<>();
    private final AtomicInteger idSequence = new AtomicInteger(1);

    public TodoModel save(TodoModel todo) {
        todo.setId(idSequence.getAndIncrement());
        store.add(todo);
        return todo;
    }

    public List<TodoModel> findAll() {
        return new ArrayList<>(store);
    }

    public Optional<TodoModel> findById(int id) {
        return store.stream().filter(t -> t.getId() == id).findFirst();
    }

    public Optional<TodoModel> update(int id, TodoModel updated) {
        for (int i = 0; i < store.size(); i++) {
            if (store.get(i).getId() == id) {
                updated.setId(id);
                store.set(i, updated);
                return Optional.of(updated);
            }
        }
        return Optional.empty();
    }

    public boolean deleteById(int id) {
        return store.removeIf(t -> t.getId() == id);
    }
}
