import {ChangeDetectionStrategy, Component, input} from "@angular/core";
import {Toast} from "primeng/toast";

@Component({
    selector: "ds-toast",
    templateUrl: "./ds-toast.component.html",
    imports: [
        Toast,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsToastComponent {
}
