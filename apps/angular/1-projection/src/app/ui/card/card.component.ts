import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { ListItemComponent } from '../list-item/list-item.component';

export interface CardItem {
  id: number;
}

@Component({
  selector: 'app-card',
  template: `
    <div class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4">
      <ng-content select="[card-image]" />

      <section>
        @for (item of list(); track item.id) {
          <app-list-item [id]="item.id" (deleted)="delete.emit($event)">
            <ng-container
              *ngTemplateOutlet="
                itemTemplate();
                context: { $implicit: item }
              " />
          </app-list-item>
        }
      </section>

      <ng-content select="[card-actions]" />
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: fit-content;
        background-color: var(--card-background);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ListItemComponent, NgTemplateOutlet],
})
export class CardComponent {
  readonly list = input.required<CardItem[]>();
  readonly itemTemplate = input.required<TemplateRef<{ $implicit: any }>>();
  readonly delete = output<number>();
}
