import {ChangeDetectionStrategy, Component, effect, ElementRef, input, output, viewChild} from "@angular/core";
import {DsButtonComponent} from "../button/ds-button.component";

@Component({
    selector: "ds-dialog",
    templateUrl: "./ds-dialog.component.html",
    styleUrl: "./ds-dialog.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsDialogComponent {
    readonly visible = input<boolean>(false);

    readonly closed = output<void>();

    private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>("dialog");

    private readonly syncOpenStateWithVisible = effect(() => this.syncOpenState(this.visible()));

    protected preventClosing(event: Event) {
        event.preventDefault();
    }

    private syncOpenState(visible: boolean) {
        if (visible) {
            this.dialog().nativeElement.showModal();
        } else {
            this.dialog().nativeElement.close();
        }
    }
}
