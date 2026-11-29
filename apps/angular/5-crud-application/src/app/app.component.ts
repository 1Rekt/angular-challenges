import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { TodoService } from '../lib/service/todo.service';
import { Todo } from './model/todo.model';

@Component({
  imports: [],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [],
})
export class AppComponent implements OnInit {
  private todoService = inject(TodoService);

  todos = this.todoService.todos;

  ngOnInit(): void {
    this.todoService.init();
  }

  update(todo: Todo) {
    this.todoService.update(todo);
  }

  delete(todo: Todo) {
    this.todoService.delete(todo);
  }
}
