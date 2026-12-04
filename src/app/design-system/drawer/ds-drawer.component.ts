import {ChangeDetectionStrategy, Component, input, output} from "@angular/core";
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
    readonly visible = input<boolean>(false);

    readonly closed = output<void>();
}
