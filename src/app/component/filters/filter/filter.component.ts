import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
    selector: 'sk-filter',
    templateUrl: './filter.component.html',
    styleUrl: './filter.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class FilterComponent {
    readonly label = input.required<string>();
}
