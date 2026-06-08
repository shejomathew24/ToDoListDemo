import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate, keyframes } from '@angular/animations';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Todo } from './models/todo.model';
import { TodoService } from './services/todo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    // Each todo item slides in from left, slides out to right
    trigger('todoItem', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-24px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('220ms ease-in', style({ opacity: 0, transform: 'translateX(24px)' }))
      ])
    ]),

    // Form card header pulses when switching add ↔ edit mode
    trigger('formMode', [
      transition('add => edit', [
        animate('250ms ease-in-out', keyframes([
          style({ transform: 'scale(1)',     offset: 0   }),
          style({ transform: 'scale(0.97)', offset: 0.5 }),
          style({ transform: 'scale(1)',     offset: 1   }),
        ]))
      ]),
      transition('edit => add', [
        animate('250ms ease-in-out', keyframes([
          style({ transform: 'scale(1)',     offset: 0   }),
          style({ transform: 'scale(0.97)', offset: 0.5 }),
          style({ transform: 'scale(1)',     offset: 1   }),
        ]))
      ])
    ]),

    // Empty-state fades in when the list becomes empty
    trigger('emptyState', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.85)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit {

  todos: Todo[] = [];
  formData: Todo = this.emptyForm();
  editingId: number | null = null;

  constructor(private todoService: TodoService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.todoService.getAll().subscribe({
      next: (data) => this.todos = data,
      error: () => this.notify('Failed to load todos', true)
    });
  }

  submit(): void {
    if (this.editingId !== null) {
      this.todoService.update(this.editingId, this.formData).subscribe({
        next: () => { this.reset(); this.loadAll(); this.notify('Todo updated!'); },
        error: () => this.notify('Update failed', true)
      });
    } else {
      this.todoService.create(this.formData).subscribe({
        next: () => { this.reset(); this.loadAll(); this.notify('Todo added!'); },
        error: () => this.notify('Create failed', true)
      });
    }
  }

  edit(todo: Todo): void {
    this.editingId = todo.id!;
    this.formData = { ...todo };
  }

  delete(id: number): void {
    this.todoService.delete(id).subscribe({
      next: () => { this.loadAll(); this.notify('Todo deleted'); },
      error: () => this.notify('Delete failed', true)
    });
  }

  toggleComplete(todo: Todo): void {
    const updated = { ...todo, completed: !todo.completed };
    this.todoService.update(todo.id!, updated).subscribe({
      next: () => this.loadAll(),
      error: () => this.notify('Status update failed', true)
    });
  }

  reset(): void {
    this.formData = this.emptyForm();
    this.editingId = null;
  }

  get pendingCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  private emptyForm(): Todo {
    return { title: '', description: '', completed: false };
  }

  private notify(message: string, isError = false): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: isError ? ['snack-error'] : ['snack-success']
    });
  }
}
