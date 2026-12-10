import {Component, ChangeDetectionStrategy, inject, OnInit} from '@angular/core';
import {Router, RouterOutlet} from "@angular/router";
import {Store} from "@ngrx/store";
import {ActionsComponent} from "./component/actions/actions.component";
import {EventMapComponent} from "./component/events-map/event-map.component";
import {FiltersComponent} from "./component/filters/filters.component";
import {appActions, appFeature} from "./core/app-store";
import {DsDrawerComponent} from "./design-system/drawer/ds-drawer.component";
import {DsPanelComponent} from "./design-system/panel/ds-panel.component";
import {DsToastComponent} from "./design-system/toast/ds-toast.component";

@Component({
    selector: 'sk-app',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        EventMapComponent,
        RouterOutlet,
        DsDrawerComponent,
        DsPanelComponent,
        DsToastComponent,
        ActionsComponent,
        FiltersComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent implements OnInit {
    private readonly router = inject(Router);
    private readonly appStore = inject(Store);
    protected readonly isContentPanelOpen = this.appStore.selectSignal(appFeature.selectIsContentPanelOpen);

    ngOnInit() {
        this.appStore.dispatch(appActions.loadMediaTypes());
    }

    protected onCloseContentPanel() {
        this.router.navigate([""]);
    }
}
