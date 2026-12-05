import {Component, ChangeDetectionStrategy, inject} from '@angular/core';
import {Router, RouterOutlet} from "@angular/router";
import {Store} from "@ngrx/store";
import {ActionsComponent} from "./component/actions/actions.component";
import {EventMapComponent} from "./component/events-map/event-map.component";
import {FiltersComponent} from "./component/filters/filters.component";
import {appFeature} from "./core/app-store";
import {DsDrawerComponent} from "./design-system/drawer/ds-drawer.component";
import {DsToastComponent} from "./design-system/toast/ds-toast.component";

@Component({
    selector: 'sk-app',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        EventMapComponent,
        RouterOutlet,
        DsDrawerComponent,
        DsToastComponent,
        ActionsComponent,
        FiltersComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent {
    private readonly router = inject(Router);
    private readonly appStore = inject(Store);
    protected readonly isContentPanelOpen = this.appStore.selectSignal(appFeature.selectIsContentPanelOpen);

    protected onCloseContentPanel() {
        this.router.navigate([""]);
    }
}
