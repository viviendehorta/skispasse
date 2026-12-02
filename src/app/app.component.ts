import {Component, ViewChild, ChangeDetectionStrategy} from '@angular/core';
import {takeUntilDestroyed} from "@angular/core/rxjs-interop";
import {NavigationEnd, Router, RouterOutlet} from "@angular/router";
import {Button} from "primeng/button";
import {Drawer} from "primeng/drawer";
import {Toast} from "primeng/toast";
import {ActionsComponent} from "./actions-component/actions.component";
import {EventMapComponent} from "./component/events-map/event-map.component";

@Component({
    selector: 'sk-app',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [
        EventMapComponent,
        RouterOutlet,
        Drawer,
        Button,
        Toast,
        ActionsComponent,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent {
    @ViewChild('contentDrawerRef') drawerRef!: Drawer;
    isActiveContentModal: boolean = false;

    constructor(private router: Router) {
        this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
            this.isActiveContentModal = event instanceof NavigationEnd
                && event.urlAfterRedirects !== ""
                && event.urlAfterRedirects !== "/";
        });
    }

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
