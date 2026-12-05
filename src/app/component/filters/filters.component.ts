import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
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
export class FiltersComponent implements OnInit {
    private readonly appStore = inject(Store);
    protected readonly isOpen = signal(true);
    private readonly countries = this.appStore.selectSignal(appFeature.selectCountries);
    private readonly checkedCountries = this.appStore.selectSignal(appFeature.selectCountryFilter);
    protected readonly countryOptions = computed<DsMultiSelectListOption[]>(() =>
        this.countries().map(country => ({
            label: country.labelFr,
            value: country.code,
            checked: this.checkedCountries().includes(country.code),
        })),
    );

    ngOnInit() {
        this.appStore.dispatch(appActions.loadCountries());
    }

    protected toggle() {
        this.isOpen.update(isOpen => !isOpen);
    }

    protected filterByCountries(countries: string[]) {
        this.appStore.dispatch(appActions.setCountryFilter({countries}));
    }
}
