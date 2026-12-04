import {ChangeDetectionStrategy, Component, input} from "@angular/core";
import {FormControl, ReactiveFormsModule} from "@angular/forms";

@Component({
    selector: "ds-input-text",
    templateUrl: "./ds-input-text.component.html",
    styleUrl: "./ds-input-text.component.scss",
    imports: [
        ReactiveFormsModule,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsInputTextComponent {
    readonly control = input.required<FormControl<string>>();
}
