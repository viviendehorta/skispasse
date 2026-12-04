import {ChangeDetectionStrategy, Component, computed, inject, linkedSignal} from '@angular/core';
import {Store} from "@ngrx/store";
import moment from "moment";
import {appFeature} from "../../core/app-store";
import {EventDetail} from "../../model/event-detail.model";
import {VideoPlayerComponent} from "./video-player/video-player.component";

@Component({
    selector: "sk-event-detail",
    styleUrls: ["./event-detail.component.scss"],
    templateUrl: "./event-detail.component.html",
    imports: [
    VideoPlayerComponent
],
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: []
})
export class EventDetailComponent {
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
    private readonly appStore = inject(Store);
    private readonly selectedEventDetail = this.appStore.selectSignal(appFeature.selectSelectedEventDetail);

    readonly lastSelectedEventDetail = linkedSignal<EventDetail | null, EventDetail | null>({
        source: this.selectedEventDetail,
        computation: (selectedEvent, previous) => selectedEvent ?? previous?.value ?? null
    });
    readonly categoryLabel = computed(() =>
        this.categoryValues.find(c => c.value === this.lastSelectedEventDetail()?.categoryId)?.label || "No category"
    );
    private readonly mediaUrl = computed(() => this.lastSelectedEventDetail()?.media.url);
    protected readonly isMediaReady = linkedSignal({
        source: this.mediaUrl,
        computation: () => false,
    });
    readonly formattedDate = computed(() => {
        const eventDetail = this.lastSelectedEventDetail();
        return eventDetail ? moment(eventDetail.eventDate).format("DD/MM/YYYY") : "";
    });

    protected onMediaReady(): void {
        this.isMediaReady.set(true);
    }
}
