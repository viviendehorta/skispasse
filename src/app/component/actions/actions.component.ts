import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {Store} from "@ngrx/store";
import exportFromJSON from "export-from-json";
import {DsButtonComponent} from "../../design-system/button/ds-button.component";
import {appActions, appFeature} from "../../core/app-store";
import {ToastMessageService} from "../../design-system/toast/toast-message.service";
import {EventInfo} from "../../model/event-info.model";

@Component({
    selector: 'sk-actions',
    imports: [
        DsButtonComponent
    ],
    templateUrl: './actions.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './actions.component.scss'
})
export class ActionsComponent {
    protected isRunningExport: boolean = false;

    private readonly appStore = inject(Store);
    private readonly toastMessageService = inject(ToastMessageService);
    protected readonly isEventCreationDisabled = this.appStore.selectSignal(appFeature.selectIsContentPanelOpen);
    private readonly events = this.appStore.selectSignal(appFeature.selectFilteredEvents);

    protected toggleSelectingLocation() {
        this.appStore.dispatch(appActions.toggleSelectingLocation());
        this.toastMessageService.displayInfo("Cliquez sur la carte à l'emplacement de l'évènement à créer.");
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
            categoryCode: eventDetail.categoryCode,
            created: eventDetail.created,
            address: eventDetail.address,
            eventDate: eventDetail.eventDate,
            city: eventDetail.city,
            country: eventDetail.countryCode,
        }));
    }
}
