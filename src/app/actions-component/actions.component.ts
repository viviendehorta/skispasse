import {ChangeDetectionStrategy, Component, inject, Input} from '@angular/core';
import {Store} from "@ngrx/store";
import exportFromJSON from "export-from-json";
import {Button} from "primeng/button";
import {mapActions, mapFeature} from "../core/map-store";
import {EventInfo} from "../model/event-info.model";

@Component({
    selector: 'actions',
    imports: [
        Button
    ],
    templateUrl: './actions.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './actions.component.scss'
})
export class ActionsComponent {
    @Input() isDisableEventCreation: boolean;

    protected isRunningExport: boolean = false;

    private readonly mapStore = inject(Store);
    private readonly events = this.mapStore.selectSignal(mapFeature.selectEvents);

    protected toggleSelectingLocation() {
        this.mapStore.dispatch(mapActions.toggleSelectingLocation());
    }

    protected exportEvents() {
        this.isRunningExport = true;
        exportFromJSON({
            data: this.toEventInfos(),
            fileName: `skispasse_export_${new Date().toISOString()}`,
            exportType: "json"
        });
        this.isRunningExport = false;
    }

    private toEventInfos(): EventInfo[] {
        return this.events().map(eventDetail => ({
            title: eventDetail.title,
            location: eventDetail.location,
            media: eventDetail.media,
            categoryId: eventDetail.categoryId,
            created: eventDetail.created,
            address: eventDetail.address,
            eventDate: eventDetail.eventDate,
            city: eventDetail.city,
            country: eventDetail.country,
        }));
    }
}
