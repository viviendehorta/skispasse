import {ChangeDetectionStrategy, Component, input, output} from "@angular/core";
import {DsButtonComponent} from "../button/ds-button.component";

@Component({
    selector: "ds-panel",
    templateUrl: "./ds-panel.component.html",
    styleUrl: "./ds-panel.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsPanelComponent {
    readonly visible = input<boolean>(false);

    readonly closed = output<void>();
}
