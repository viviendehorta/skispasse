import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {Store} from "@ngrx/store";
import {ButtonDirective} from "primeng/button";
import {FileSelectEvent, FileUpload} from "primeng/fileupload";
import {InputText} from "primeng/inputtext";
import {Select} from "primeng/select";
import {mapActions, mapFeature} from "../../core/map-store";

@Component({
    templateUrl: "./event-creation.component.html",
    styleUrls: ["event-creation.component.scss"],
    imports: [
        ReactiveFormsModule,
        InputText,
        Select,
        FileUpload,
        ButtonDirective,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: []
})
export class EventCreationComponent {
    private readonly mapStore = inject(Store);
    private readonly router = inject(Router);

    //the location is only needed to prefill the form when it opens: read once, no subscription
    private readonly location = this.mapStore.selectSignal(mapFeature.selectLocationForEventCreation)();

    readonly titleControl = new FormControl<string>("", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly cityControl = new FormControl<string>("", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly countryControl = new FormControl<string>("", {
        nonNullable: true,
        validators: Validators.required
    });
    readonly categoryControl = new FormControl<string | null>(null, {
        validators: Validators.required
    });
    readonly latitudeControl = new FormControl<number | null>(this.location?.latitude ?? null, {
        validators: Validators.required
    });
    readonly longitudeControl = new FormControl<number | null>(this.location?.longitude ?? null, {
        validators: Validators.required
    });
    readonly creationForm = new FormGroup({
        title: this.titleControl,
        city: this.cityControl,
        country: this.countryControl,
        category: this.categoryControl,
        latitude: this.latitudeControl,
        longitude: this.longitudeControl,
    });

    categoryValues: { label: string, value: string | null }[] = [
        {
            label: "-",
            value: null
        },
        {
            label: "Crime environnemental",
            value: "CRIME_ENVIRONNEMENTAL"
        },
        {
            label: "Crise climatique",
            value: "CRISE_CLIMATIQUE"
        },
        {
            label: "Délinquance financière",
            value: "DELINQUANCE_FINANCIERE"
        },
        {
            label: "Droits humains",
            value: "DROITS_HUMAINS"
        },
        {
            label: "Santé publique",
            value: "SANTE_PUBLIQUE"
        },
        {
            label: "Secret défense",
            value: "SECRET_DEFENSE"
        },
        {
            label: "Sécurité alimentaire",
            value: "SECURITE_ALIMENTAIRE"
        },
        {
            label: "Violences sexuelles",
            value: "VIOLENCES_SEXUELLES"
        },
        {
            label: "Évènementiel",
            value: "EVENEMENTIEL"
        }
    ];

    mediaFile: File | null = null;

    protected onSubmit() {
        if (this.creationForm.valid && this.mediaFile) {
            this.mapStore.dispatch(mapActions.addEvent({
                title: this.titleControl.value,
                city: this.cityControl.value,
                country: this.countryControl.value,
                category: this.categoryControl.value!!,
                longitude: this.longitudeControl.value!!,
                latitude: this.latitudeControl.value!!,
                mediaFile: this.mediaFile
            }));
            this.router.navigate([""]);
        }
    }

    protected onSelect(fileSelectionEvent: FileSelectEvent) {
        this.mediaFile = fileSelectionEvent.files[0];
    }
}
