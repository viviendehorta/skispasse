import {ChangeDetectionStrategy, Component, input, signal} from "@angular/core";
import {DsButtonComponent} from "../button/ds-button.component";

@Component({
    selector: "ds-drawer",
    templateUrl: "./ds-drawer.component.html",
    styleUrl: "./ds-drawer.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsDrawerComponent {
    readonly icon = input.required<"pi pi-filter">();
    readonly label = input.required<string>();

    protected readonly isOpen = signal(true);

    protected open() {
        this.isOpen.set(true);
    }

    protected close() {
        this.isOpen.set(false);
    }
}
