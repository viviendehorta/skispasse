import {ChangeDetectionStrategy, Component, input, output} from "@angular/core";

@Component({
    selector: "ds-date-field",
    templateUrl: "./ds-date-field.component.html",
    styleUrl: "./ds-date-field.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsDateFieldComponent {
    readonly label = input.required<string>();
    readonly value = input.required<string | null>();
    readonly min = input<string | null>(null);
    readonly max = input<string | null>(null);
    readonly valueChange = output<string | null>();

    protected changeValue(value: string) {
        this.valueChange.emit(value || null);
    }
}
