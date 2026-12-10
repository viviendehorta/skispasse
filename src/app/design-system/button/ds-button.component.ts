import {ChangeDetectionStrategy, Component, input} from "@angular/core";

@Component({
    selector: "ds-button",
    templateUrl: "./ds-button.component.html",
    styleUrl: "./ds-button.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsButtonComponent {
    readonly type = input<"button" | "submit">("button");
    readonly disabled = input<boolean>(false);
    readonly icon = input<string>();
    readonly label = input<string>();
}
