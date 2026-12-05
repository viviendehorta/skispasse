import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {Store} from "@ngrx/store";
import {appActions, appFeature} from "../../core/app-store";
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
    private readonly appStore = inject(Store);
    protected readonly isOpen = signal(true);
    private readonly checkedGeographicAreas = this.appStore.selectSignal(appFeature.selectGeographicAreaFilter);
    protected readonly geographicAreas = computed<DsMultiSelectListOption[]>(() =>
        [
            {label: "France", value: "FRANCE"},
            {label: "Brésil", value: "BRESIL"},
            {label: "Chine", value: "CHINE"},
        ].map(area => ({...area, checked: this.checkedGeographicAreas().includes(area.value)})),
    );

    protected toggle() {
        this.isOpen.update(isOpen => !isOpen);
    }

    protected filterByGeographicAreas(geographicAreas: string[]) {
        this.appStore.dispatch(appActions.setGeographicAreaFilter({geographicAreas}));
    }
}
