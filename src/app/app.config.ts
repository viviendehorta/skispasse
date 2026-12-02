import {provideHttpClient, withXhr} from "@angular/common/http";
import {ApplicationConfig, provideZoneChangeDetection} from "@angular/core";
import {provideRouter} from "@angular/router";
import {provideEffects} from "@ngrx/effects";
import {provideRouterStore, routerReducer} from "@ngrx/router-store";
import {provideState, provideStore} from '@ngrx/store';
import {provideStoreDevtools} from "@ngrx/store-devtools";
import {ConfirmationService, MessageService} from "primeng/api";
import {providePrimeNG} from "primeng/config";
import {primengPreset} from "../style/primeng-preset";
import {mapEffects, mapFeature} from "./core/map-store";
import {EventService} from "./core/service/event.service";
import {routes} from "./routes";

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({eventCoalescing: true}),
        provideRouter(routes),
        providePrimeNG({
            theme: {
                preset: primengPreset,
            },
            translation: {
                dayNamesMin: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
                monthNames: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
                monthNamesShort: ["jan", "fév", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"],
            },
            license: "eyJpZCI6IjkzMzY0ZWZjLWZhMTMtNGI3ZC04ZWQ3LTMzOWY5NDZkYTRhNyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTU5NjYxOTksImV4cCI6MTgyNzUwMjE5OX0.rKodG6CJiAVXk8ame6p5ZLVFTyFxU0RcfnmhN6pfvFrSiuw-G-1aL6kuJB8obnZjhcC6HtwuRCiPsbh4z4bXCw"
        }),
        provideHttpClient(withXhr()),
        provideStore({router: routerReducer}),
        provideRouterStore(),
        provideState(mapFeature),
        provideEffects([mapEffects]),
        provideStoreDevtools(),
        ConfirmationService,
        EventService,
        MessageService
    ]
};
