import {provideHttpClient, withXhr} from "@angular/common/http";
import {ApplicationConfig, provideZoneChangeDetection} from "@angular/core";
import {provideRouter} from "@angular/router";
import {provideEffects} from "@ngrx/effects";
import {provideRouterStore, routerReducer} from "@ngrx/router-store";
import {provideState, provideStore} from '@ngrx/store';
import {provideStoreDevtools} from "@ngrx/store-devtools";
import {appEffects, appFeature} from "./core/app-store";
import {EventService} from "./core/service/event.service";
import {provideDesignSystem} from "./design-system/provide-design-system";
import {routes} from "./routes";

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({eventCoalescing: true}),
        provideRouter(routes),
        provideDesignSystem(),
        provideHttpClient(withXhr()),
        provideStore({router: routerReducer}),
        provideRouterStore(),
        provideState(appFeature),
        provideEffects([appEffects]),
        provideStoreDevtools(),
        EventService,
    ]
};
