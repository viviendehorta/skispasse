import {ChangeDetectionStrategy, Component, input, linkedSignal, output} from "@angular/core";
import {DsMultiSelectListOption} from "./ds-multi-select-list-option.model";

@Component({
    selector: "ds-checkbox-list",
    templateUrl: "./ds-checkbox-list.component.html",
    styleUrl: "./ds-checkbox-list.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsCheckboxListComponent {
    readonly options = input.required<DsMultiSelectListOption[]>();
    readonly checkedValuesChange = output<string[]>();

    protected readonly checkedValues = linkedSignal(() =>
        this.options().filter(option => option.checked).map(option => option.value),
    );

    protected toggle(toggledValue: string, checked: boolean) {
        const checkedValues = this.checkedValues();
        this.checkedValues.set(
            this.options()
                .map(option => option.value)
                .filter(value => value === toggledValue ? checked : checkedValues.includes(value)),
        );
        this.checkedValuesChange.emit(this.checkedValues());
    }
}
