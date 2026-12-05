import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {DsButtonComponent} from "../../design-system/button/ds-button.component";
import {FilterComponent} from "./filter/filter.component";

@Component({
    selector: 'sk-filters',
    templateUrl: './filters.component.html',
    styleUrl: './filters.component.scss',
    imports: [
        DsButtonComponent,
        FilterComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class FiltersComponent {
    protected readonly isOpen = signal(false);

    protected toggle() {
        this.isOpen.update(isOpen => !isOpen);
    }
}
