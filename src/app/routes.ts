import {Routes} from '@angular/router';
import {EventCreationComponent} from "./component/event-creation/event-creation.component";

export const routes: Routes = [
    {
        path: "event-creation",
        component: EventCreationComponent,
    },
    {
        path: "event-detail/:eventId",
        children: [],
    },
    {
        path: "**",
        redirectTo: "",
        pathMatch: "full"
    },
];
