import {ChangeDetectionStrategy, Component, effect, ElementRef, input, output, viewChild} from "@angular/core";
import {DsButtonComponent} from "../../design-system/button/ds-button.component";

@Component({
    selector: "sk-modal",
    templateUrl: "./modal.component.html",
    styleUrl: "./modal.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class ModalComponent {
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
