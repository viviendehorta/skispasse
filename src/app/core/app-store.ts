import {inject} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {createActionGroup, createFeature, createReducer, createSelector, emptyProps, on, props, Store} from "@ngrx/store";
import {produce} from "immer";
import {Router} from "@angular/router";
import {getRouterSelectors, routerNavigatedAction} from "@ngrx/router-store";
import {catchError, concatMap, filter, map, of, switchMap, tap, withLatestFrom} from "rxjs";
import {Country} from "../model/country.model";
import {EventCreation} from "../model/event-creation.model";
import {EventDetail} from "../model/event-detail.model";
import {LonLat} from "../model/lonlat.model";
import {CountryService} from "./service/country.service";
import {EventService} from "./service/event.service";
import {ToastMessageService} from "../design-system/toast/toast-message.service";

const {selectRouteParam, selectQueryParam, selectUrl} = getRouterSelectors();

export interface AppState {
    events: EventDetail[],
    countries: Country[],
    countryFilter: string[],
    isAddingEvent: boolean,
    isLoadingEvents: boolean,
    isSelectingLocation: boolean,
}

const initialState: AppState = {
    events: [],
    countries: [],
    countryFilter: [],
    isAddingEvent: false,
    isLoadingEvents: false,
    isSelectingLocation: false,
};

export const appActions = createActionGroup({
    source: 'Map',
    events: {
        addEvent: props<{ eventCreation: EventCreation }>(),
        addEventSuccess: props<{ eventDetail: EventDetail }>(),
        addEventFailure: props<{ title: string }>(),

        loadEvents: emptyProps(),
        loadEventsSuccess: props<{ events: EventDetail[] }>(),
        loadEventsFailure: emptyProps(),

        loadCountries: emptyProps(),
        loadCountriesSuccess: props<{ countries: Country[] }>(),
        loadCountriesFailure: emptyProps(),

        toggleSelectingLocation: emptyProps(),

        setCountryFilter: props<{ countries: string[] }>(),
    },
});

export const appFeature = createFeature({
    name: 'App',
    reducer: createReducer(
        initialState,
        on(appActions.addEvent, (state, {}) => {
            return produce(state, draft => {
                draft.isAddingEvent = true;
            });
        }),
        on(appActions.addEventSuccess, (state, {eventDetail}) => {
            return produce(state, draft => {
                draft.events = [...state.events, eventDetail];
                draft.isAddingEvent = false;
            });
        }),
        on(appActions.loadEvents, (state, {}) => {
            return produce(state, draft => {
                draft.isLoadingEvents = true;
            });
        }),
        on(appActions.loadEventsSuccess, (state, {events}) => {
            return produce(state, draft => {
                draft.events = events;
                draft.isLoadingEvents = false;
            });
        }),
        on(appActions.addEventFailure, (state) => {
            return {
                ...state,
                isAddingEvent: false
            };
        }),
        on(appActions.loadEventsFailure, (state) => {
            return {
                ...state,
                isLoadingEvents: false
            };
        }),
        on(routerNavigatedAction, (state) => {
            return {
                ...state,
                isSelectingLocation: false
            };
        }),
        on(appActions.toggleSelectingLocation, (state, {}) => {
            return {
                ...state,
                isSelectingLocation: !state.isSelectingLocation
            };
        }),
        on(appActions.loadCountriesSuccess, (state, {countries}) => {
            return produce(state, draft => {
                draft.countries = countries;
            });
        }),
        on(appActions.setCountryFilter, (state, {countries}) => {
            return produce(state, draft => {
                draft.countryFilter = countries;
            });
        }),
    ),
    extraSelectors: ({selectEvents}) => ({
        selectIsContentPanelOpen: createSelector(
            selectUrl,
            (url): boolean => !!url && url !== "/"
        ),
        selectSelectedEventDetail: createSelector(
            selectEvents,
            selectRouteParam("eventId"),
            (events, selectedEventId): EventDetail | null => {
                if (!selectedEventId) {
                    return null;
                }
                return events.find(e => e.id === selectedEventId) || null;
            }
        ),
        selectLocationForEventCreation: createSelector(
            selectQueryParam("lon"),
            selectQueryParam("lat"),
            (longitude, latitude): LonLat | null => {
                if (!longitude || !latitude) {
                    return null;
                }
                return {longitude: Number(longitude), latitude: Number(latitude)};
            }
        ),
    }),
});

const addEventEffect = createEffect(
    (actions$ = inject(Actions), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(appActions.addEvent),
            concatMap(({eventCreation}) => eventService.addEvent(eventCreation).pipe(
                map(eventDetail => appActions.addEventSuccess({eventDetail: eventDetail})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.addEventFailure({title: eventCreation.title}));
                })
            ))
        );
    },
    {functional: true}
);

const loadEventsEffect = createEffect(
    (actions$ = inject(Actions), store = inject(Store), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(appActions.loadEvents),
            withLatestFrom(store.select(appFeature.selectCountryFilter)),
            switchMap(([, countries]) => eventService.listEvents(countries).pipe(
                map(events => appActions.loadEventsSuccess({events: events})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.loadEventsFailure());
                })
            ))
        );
    },
    {functional: true}
);

const loadCountriesEffect = createEffect(
    (actions$ = inject(Actions), countryService = inject(CountryService)) => {
        return actions$.pipe(
            ofType(appActions.loadCountries),
            switchMap(() => countryService.listCountries().pipe(
                map(countries => appActions.loadCountriesSuccess({countries})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.loadCountriesFailure());
                })
            ))
        );
    },
    {functional: true}
);

const reloadEventsOnFilterChangeEffect = createEffect(
    (actions$ = inject(Actions)) => {
        return actions$.pipe(
            ofType(appActions.setCountryFilter),
            map(() => appActions.loadEvents())
        );
    },
    {functional: true}
);

const addEventFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.addEventFailure),
            tap(({title}) => toastMessageService.displayError(`Erreur de création de l'évènement "${title}".`))
        );
    },
    {functional: true, dispatch: false}
);

const loadEventsFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.loadEventsFailure),
            tap(() => toastMessageService.displayError("Erreur de chargement des évènements."))
        );
    },
    {functional: true, dispatch: false}
);

const loadCountriesFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.loadCountriesFailure),
            tap(() => toastMessageService.displayError("Erreur de chargement des pays."))
        );
    },
    {functional: true, dispatch: false}
);

const navigateHomeAfterAddEventEffect = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(appActions.addEventSuccess),
            filter(() => router.url.startsWith("/event-creation")),
            tap(() => router.navigate([""]))
        );
    },
    {functional: true, dispatch: false}
);

export const appEffects = {
    addEventEffect,
    loadEventsEffect,
    loadCountriesEffect,
    reloadEventsOnFilterChangeEffect,
    addEventFailureToastEffect,
    loadEventsFailureToastEffect,
    loadCountriesFailureToastEffect,
    navigateHomeAfterAddEventEffect
};
