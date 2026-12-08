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
    readonly icon = input<"pi pi-plus" | "pi pi-file-export" | "pi pi-times" | "pi pi-filter">();
    readonly label = input<string>();
}
