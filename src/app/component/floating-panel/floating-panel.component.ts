import {ChangeDetectionStrategy, Component, input, output} from "@angular/core";
import {DsButtonComponent} from "../../design-system/button/ds-button.component";

@Component({
    selector: "sk-floating-panel",
    templateUrl: "./floating-panel.component.html",
    styleUrl: "./floating-panel.component.scss",
    imports: [
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class FloatingPanelComponent {
    readonly visible = input<boolean>(false);

    readonly closed = output<void>();
}
