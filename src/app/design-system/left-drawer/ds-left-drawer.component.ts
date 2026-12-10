import {ChangeDetectionStrategy, Component, input, signal} from "@angular/core";
import {DsButtonComponent} from "../button/ds-button.component";

@Component({
    selector: "ds-left-drawer",
    templateUrl: "./ds-left-drawer.component.html",
    styleUrl: "./ds-left-drawer.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsLeftDrawerComponent {
    readonly icon = input.required<string>();
    readonly label = input.required<string>();

    protected readonly isOpen = signal(true);

    protected open() {
        this.isOpen.set(true);
    }

    protected close() {
        this.isOpen.set(false);
    }
}
