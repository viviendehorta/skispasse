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
    private readonly countries = this.appStore.selectSignal(appFeature.selectEventCountries);
    private readonly checkedCountries = this.appStore.selectSignal(appFeature.selectCountryCodeFilter);
    protected readonly countryOptions = computed<DsMultiSelectListOption[]>(() =>
        this.countries().map(country => ({
            label: country.labelFr,
            value: country.code,
            checked: this.checkedCountries().includes(country.code),
        })),
    );
    private readonly categories = this.appStore.selectSignal(appFeature.selectCategories);
    private readonly checkedCategories = this.appStore.selectSignal(appFeature.selectCategoryCodeFilter);
    protected readonly categoryOptions = computed<DsMultiSelectListOption[]>(() =>
        this.categories().map(category => {
            return ({
                label: category.labelFr,
                value: category.code,
                checked: this.checkedCategories().includes(category.code),
            });
        }),
    );

    ngOnInit() {
        this.appStore.dispatch(appActions.loadCountries());
        this.appStore.dispatch(appActions.loadCategories());
    }

    protected toggle() {
        this.isOpen.update(isOpen => !isOpen);
    }

    protected filterByCountries(countryCodes: string[]) {
        this.appStore.dispatch(appActions.setCountryFilter({countryCodes}));
    }

    protected filterByCategories(categoryCodes: string[]) {
        this.appStore.dispatch(appActions.setCategoryFilter({categoryCodes}));
    }
}
