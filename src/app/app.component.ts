import {Component, ChangeDetectionStrategy, inject, OnInit} from '@angular/core';
import {Router, RouterOutlet} from "@angular/router";
import {Store} from "@ngrx/store";
import {ActionsComponent} from "./component/actions/actions.component";
import {EventDetailComponent} from "./component/event-detail/event-detail.component";
import {EventMapComponent} from "./component/events-map/event-map.component";
import {FiltersComponent} from "./component/filters/filters.component";
import {appActions, appFeature} from "./core/app-store";
import {ModalComponent} from "./component/modal/modal.component";
import {DsLeftDrawerComponent} from "./design-system/left-drawer/ds-left-drawer.component";
import {FloatingPanelComponent} from "./component/floating-panel/floating-panel.component";
import {DsToastComponent} from "./design-system/toast/ds-toast.component";

@Component({
    selector: 'sk-app',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        EventMapComponent,
        RouterOutlet,
        ModalComponent,
        DsLeftDrawerComponent,
        FloatingPanelComponent,
        DsToastComponent,
        ActionsComponent,
        FiltersComponent,
        EventDetailComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent implements OnInit {
    private readonly router = inject(Router);
    private readonly appStore = inject(Store);
    protected readonly isEventDetailOpen = this.appStore.selectSignal(appFeature.selectIsEventDetailOpen);
    protected readonly isDialogOpen = this.appStore.selectSignal(appFeature.selectIsDialogOpen);

    ngOnInit() {
        this.appStore.dispatch(appActions.loadMediaTypes());
    }

    protected goToHomePage() {
        this.router.navigate([""]);
    }
}
