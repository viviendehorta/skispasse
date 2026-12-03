import {Component, ViewChild, ChangeDetectionStrategy, inject} from '@angular/core';
import {Router, RouterOutlet} from "@angular/router";
import {Store} from "@ngrx/store";
import {ButtonDirective} from "primeng/button";
import {Drawer} from "primeng/drawer";
import {Toast} from "primeng/toast";
import {ActionsComponent} from "./actions-component/actions.component";
import {EventMapComponent} from "./component/events-map/event-map.component";
import {appFeature} from "./core/app-store";

@Component({
    selector: 'sk-app',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        EventMapComponent,
        RouterOutlet,
        Drawer,
        ButtonDirective,
        Toast,
        ActionsComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent {
    @ViewChild('contentDrawerRef') drawerRef!: Drawer;
    private readonly router = inject(Router);
    private readonly appStore = inject(Store);
    protected readonly isContentPanelOpen = this.appStore.selectSignal(appFeature.selectIsContentPanelOpen);

    protected onCloseContentPanel() {
        this.goBackHome();
    }

    private goBackHome() {
        this.router.navigate([""]);
    }

    protected closeCallback(event: MouseEvent) {
        this.drawerRef.close(event);
        this.goBackHome();
    }
}
