import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Store} from "@ngrx/store";
import {appActions, appFeature} from "../../core/app-store";
import {DsButtonComponent} from "../../design-system/button/ds-button.component";
import {DsFileUploadComponent} from "../../design-system/file-upload/ds-file-upload.component";
import {DsInputTextComponent} from "../../design-system/input-text/ds-input-text.component";
import {DsSelectOption} from "../../design-system/select/ds-select-option.model";
import {DsSelectComponent} from "../../design-system/select/ds-select.component";

@Component({
    templateUrl: "./event-creation.component.html",
    styleUrls: ["event-creation.component.scss"],
    imports: [
        ReactiveFormsModule,
        DsInputTextComponent,
        DsSelectComponent,
        DsFileUploadComponent,
        DsButtonComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: []
})
export class EventCreationComponent {
    private readonly appStore = inject(Store);

    protected readonly isEventCreationPending = this.appStore.selectSignal(appFeature.selectIsEventCreationPending);

    private readonly location = this.appStore.selectSignal(appFeature.selectLocationForEventCreation)();

    readonly titleControl = new FormControl<string>("", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly cityControl = new FormControl<string>("", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly countryControl = new FormControl<string | null>(null, {
        validators: Validators.required
    });
    readonly categoryControl = new FormControl<string | null>(null, {
        validators: Validators.required
    });
    readonly latitudeControl = new FormControl<string>(this.location?.latitude.toString() ?? "", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly longitudeControl = new FormControl<string>(this.location?.longitude.toString() ?? "", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly eventCreationForm = new FormGroup({
        title: this.titleControl,
        city: this.cityControl,
        country: this.countryControl,
        category: this.categoryControl,
        latitude: this.latitudeControl,
        longitude: this.longitudeControl,
    });

    private readonly categories = this.appStore.selectSignal(appFeature.selectCategories);
    protected readonly categoryOptions = computed<DsSelectOption[]>(() => [
        {label: "-", value: null},
        ...this.categories().map(category => ({label: category.labelFr, value: category.code})),
    ]);

    private readonly countries = this.appStore.selectSignal(appFeature.selectCountries);
    protected readonly countryOptions = computed<DsSelectOption[]>(() => [
        {label: "-", value: null},
        ...this.countries().map(country => ({label: country.labelFr, value: country.code})),
    ]);

    protected readonly acceptedMediaContentTypes = this.appStore.selectSignal(appFeature.selectAcceptedMediaContentTypes);

    mediaFile: File | null = null;

    protected onSubmit() {
        if (this.eventCreationForm.valid && this.mediaFile) {
            this.appStore.dispatch(appActions.submitEventCreation({
                eventCreation: {
                    title: this.titleControl.value,
                    city: this.cityControl.value,
                    country: this.countryControl.value!!,
                    category: this.categoryControl.value!!,
                    longitude: Number(this.longitudeControl.value),
                    latitude: Number(this.latitudeControl.value),
                    mediaFile: this.mediaFile
                }
            }));
        }
    }

    protected onSelect(file: File | null) {
        this.mediaFile = file;
    }
}
