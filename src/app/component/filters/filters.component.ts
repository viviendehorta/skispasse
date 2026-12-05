import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {DsButtonComponent} from "../../design-system/button/ds-button.component";
import {DsCheckboxListComponent} from "../../design-system/multi-select-list/ds-checkbox-list.component";
import {DsMultiSelectListOption} from "../../design-system/multi-select-list/ds-multi-select-list-option.model";
import {FilterComponent} from "./filter/filter.component";

@Component({
    selector: 'sk-filters',
    templateUrl: './filters.component.html',
    styleUrl: './filters.component.scss',
    imports: [
        DsButtonComponent,
        FilterComponent,
        DsCheckboxListComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class FiltersComponent {
    protected readonly isOpen = signal(true);
    protected readonly checkedGeographicAreas = signal<string[]>(["MONDE"]);
    protected readonly geographicAreas = computed<DsMultiSelectListOption[]>(() =>
        [
            {label: "Monde", value: "MONDE"},
            {label: "France", value: "FRANCE"},
            {label: "Brésil", value: "BRESIL"},
            {label: "Chine", value: "CHINE"},
        ].map(area => ({...area, checked: this.checkedGeographicAreas().includes(area.value)})),
    );

    protected toggle() {
        this.isOpen.update(isOpen => !isOpen);
    }
}
