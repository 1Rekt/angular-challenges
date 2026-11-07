import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  FakeHttpService,
  randStudent,
} from '../../data-access/fake-http.service';
import { StudentStore } from '../../data-access/student.store';
import { CardComponent } from '../../ui/card/card.component';

@Component({
  selector: 'app-student-card',
  template: `
    <app-card
      style="--card-background: rgba(0, 250, 0, 0.1)"
      [list]="students()"
      [itemTemplate]="itemTemplate"
      (delete)="delete($event)">
      <img
        card-image
        ngSrc="assets/img/student.webp"
        width="200"
        height="200"
        alt="" />
      <ng-template #itemTemplate let-student>
        {{ student.firstName }}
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
  imports: [CardComponent, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentCardComponent implements OnInit {
  private http = inject(FakeHttpService);
  private store = inject(StudentStore);

  students = this.store.students;
  ngOnInit(): void {
    this.http.fetchStudents$.subscribe((s) => this.store.addAll(s));
  }

  add() {
    this.store.addOne(randStudent());
  }

  delete(id: number) {
    this.store.deleteOne(id);
  }
}
