import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
    selector: "ds-photo",
    templateUrl: "./ds-photo.component.html",
    styleUrl: "./ds-photo.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsPhotoComponent {
    readonly url = input.required<string>();
    readonly alt = input.required<string>();
}
