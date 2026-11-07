import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  FakeHttpService,
  randTeacher,
} from '../../data-access/fake-http.service';
import { TeacherStore } from '../../data-access/teacher.store';
import { CardComponent } from '../../ui/card/card.component';

@Component({
  selector: 'app-teacher-card',
  template: `
    <app-card
      style="--card-background: rgba(250, 0, 0, 0.1)"
      [list]="teachers()"
      [itemTemplate]="itemTemplate"
      (delete)="delete($event)">
      <img
        card-image
        ngSrc="assets/img/teacher.png"
        width="200"
        height="200"
        alt="" />
      <ng-template #itemTemplate let-teacher>
        {{ teacher.firstName }}
      </ng-template>
      <button
        card-actions
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="add()">
        Add
      </button>
    </app-card>
  `,
  styles: [``],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CardComponent, NgOptimizedImage],
})
export class TeacherCardComponent implements OnInit {
  private http = inject(FakeHttpService);
  private store = inject(TeacherStore);

  teachers = this.store.teachers;
  ngOnInit(): void {
    this.http.fetchTeachers$.subscribe((t) => this.store.addAll(t));
  }

  add() {
    this.store.addOne(randTeacher());
  }

  delete(id: number) {
    this.store.deleteOne(id);
  }
}
