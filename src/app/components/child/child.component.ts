import { Component, computed, effect, EventEmitter, Input, Output, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {
  // Parent → Child signals
  @Input({ required: true }) mode!: Signal<string>;
  @Input({ required: true }) countFromParent!: Signal<number>;
  @Input({ required: true }) users!: Signal<string[]>;

  // Child → Parent communication
  @Output() childStatusChange = new EventEmitter<string>();

  // Child's own signal
  childLoaded = signal(false);

  // computed in child
  greeting = computed(() =>
    `Hello! Parent mode is ${this.mode()} and count is ${this.countFromParent()}.`
  );

  constructor() {

    // Effect runs when parent signals change
    effect(() => {
      console.log("Child: Mode changed in parent →", this.mode());
    });

    effect(() => {
      console.log("Child: Count changed in parent →", this.countFromParent());
    });

    effect(() => {
      console.log("Child: Users changed →", this.users());
    });

    // Child effect based on own signal
    effect(() => {
      if (this.childLoaded()) {
        console.log("Child fully loaded!");
      }
    });

    // Set child signal true
    this.childLoaded.set(true);
  }

  // Sending value to parent
  sendStatus() {
    this.childStatusChange.emit("Child says: Everything is OK!");
  }
}
