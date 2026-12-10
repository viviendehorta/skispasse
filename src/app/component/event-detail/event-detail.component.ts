import {ChangeDetectionStrategy, Component, computed, inject, linkedSignal} from '@angular/core';
import {DatePipe} from "@angular/common";
import {Store} from "@ngrx/store";
import {appFeature} from "../../core/app-store";
import {EventDetail} from "../../model/event-detail.model";
import {DsPhotoComponent} from "../../design-system/photo/ds-photo.component";
import {DsVideoComponent} from "../../design-system/video/ds-video.component";

@Component({
    selector: "sk-event-detail",
    styleUrls: ["./event-detail.component.scss"],
    templateUrl: "./event-detail.component.html",
    imports: [
        DatePipe,
        DsPhotoComponent,
        DsVideoComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: []
})
export class EventDetailComponent {
    private readonly appStore = inject(Store);
    private readonly selectedEventDetail = this.appStore.selectSignal(appFeature.selectSelectedEventDetail);

    readonly lastSelectedEventDetail = linkedSignal<EventDetail | null, EventDetail | null>({
        source: this.selectedEventDetail,
        computation: (selectedEvent, previous) => selectedEvent ?? previous?.value ?? null
    });
    private readonly mediaTypeCodes = this.appStore.selectSignal(appFeature.selectMediaTypeCodes);
    readonly displayedMediaType = computed(() => {
        const mediaType = this.lastSelectedEventDetail()?.media.type;
        return mediaType && this.mediaTypeCodes().includes(mediaType) ? mediaType : null;
    });
    private readonly countries = this.appStore.selectSignal(appFeature.selectCountries);
    readonly countryLabel = computed(() => {
        const countryCode = this.lastSelectedEventDetail()?.countryCode;
        return this.countries().find(country => country.code === countryCode)?.labelFr ?? countryCode;
    });
}
