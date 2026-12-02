import {ChangeDetectionStrategy, Component, computed, inject, linkedSignal} from '@angular/core';
import {Store} from "@ngrx/store";
import moment from "moment";
import {mapFeature} from "../../core/map-store";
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
    private readonly store = inject(Store);
    private readonly selectedEventDetail = this.store.selectSignal(mapFeature.selectSelectedEventDetail);

    //keeps the last selected event when the selection is cleared (same behaviour as the former filter(!!selectedEvent))
    readonly eventDetail = linkedSignal<EventDetail | null, EventDetail | null>({
        source: this.selectedEventDetail,
        computation: (selectedEvent, previous) => selectedEvent ?? previous?.value ?? null
    });
    readonly categoryLabel = computed(() =>
        this.categoryValues.find(c => c.value === this.eventDetail()?.categoryId)?.label || "No category"
    );
    readonly formattedDate = computed(() => {
        const eventDetail = this.eventDetail();
        return eventDetail ? moment(eventDetail.eventDate).format("DD/MM/YYYY") : "";
    });
}
