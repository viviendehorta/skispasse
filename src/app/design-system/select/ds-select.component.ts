import {ChangeDetectionStrategy, Component, input} from "@angular/core";
import {FormControl, ReactiveFormsModule} from "@angular/forms";
import {DsSelectOption} from "./ds-select-option.model";

@Component({
    selector: "ds-select",
    templateUrl: "./ds-select.component.html",
    styleUrl: "./ds-select.component.scss",
    imports: [
        ReactiveFormsModule,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsSelectComponent {
    readonly options = input.required<DsSelectOption[]>();
    readonly control = input.required<FormControl<string | null>>();
}
