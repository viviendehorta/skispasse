import {inject} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {createActionGroup, createFeature, createReducer, createSelector, emptyProps, on, props} from "@ngrx/store";
import {produce} from "immer";
import {Router} from "@angular/router";
import {catchError, concatMap, filter, map, of, switchMap, tap} from "rxjs";
import {EventDetail} from "../model/event-detail.model";
import {LonLat} from "../model/lonlat.model";
import {EventService} from "./service/event.service";
import {ToastMessageService} from "./service/toast-message.service";

export interface MapState {
    events: EventDetail[],
    isAddingEvent: boolean,
    isLoadingEvents: boolean,
    locationForEventCreation: LonLat | null,
    selectedEventId: string | null,
    selectingLocation: boolean,
}

const initialState: MapState = {
    events: [],
    isAddingEvent: false,
    isLoadingEvents: false,
    locationForEventCreation: null,
    selectedEventId: null,
    selectingLocation: false,
};

export const mapActions = createActionGroup({
    source: 'Map',
    events: {
        addEvent: props<{
            title: string,
            city: string,
            country: string,
            category: string,
            longitude: number,
            latitude: number,
            mediaFile: File }>(),
        addEventSuccess: props<{ eventDetail: EventDetail }>(),
        addEventFailure: props<{ title: string }>(),

        loadEvents: emptyProps(),
        loadEventsSuccess: props<{ events: EventDetail[] }>(),
        loadEventsFailure: emptyProps(),

        setLocationForEventCreation: props<{ location: LonLat }>(),
        setSelectedEvent: props<{ eventId: string | null }>(),
        toggleSelectingLocation: emptyProps(),
    },
});

export const mapFeature = createFeature({
    name: 'Map',
    reducer: createReducer(
        initialState,
        on(mapActions.addEvent, (state, {}) => {
            return produce(state, draft => {
                draft.isAddingEvent = true;
            });
        }),
        on(mapActions.addEventSuccess, (state, {eventDetail}) => {
            return produce(state, draft => {
                draft.events = [...state.events, eventDetail];
                draft.locationForEventCreation = null;
                draft.isAddingEvent = false;
            });
        }),
        on(mapActions.loadEvents, (state, {}) => {
            return produce(state, draft => {
                draft.isLoadingEvents = true;
            });
        }),
        on(mapActions.loadEventsSuccess, (state, {events}) => {
            return produce(state, draft => {
                draft.events = events;
                draft.isLoadingEvents = false;
            });
        }),
        on(mapActions.addEventFailure, (state) => {
            return {
                ...state,
                isAddingEvent: false
            };
        }),
        on(mapActions.loadEventsFailure, (state) => {
            return {
                ...state,
                isLoadingEvents: false
            };
        }),
        on(mapActions.setLocationForEventCreation, (state, {location}) => {
            return {
                ...state,
                locationForEventCreation: location,
                selectingLocation: false
            };
        }),
        on(mapActions.setSelectedEvent, (state, {eventId}) => {
            return produce(state, draft => {
                draft.selectedEventId = eventId;
            });
        }),
        on(mapActions.toggleSelectingLocation, (state, {}) => {
            return {
                ...state,
                selectingLocation: !state.selectingLocation
            };
        }),
    ),
    extraSelectors: ({selectEvents, selectSelectedEventId}) => ({
        selectSelectedEventDetail: createSelector(
            selectEvents,
            selectSelectedEventId,
            (events, selectedEventId): EventDetail | null => {
                if (!selectedEventId) {
                    return null;
                }
                return events.find(e => e.id === selectedEventId) || null;
            }
        ),
    }),
});

const addEventEffect = createEffect(
    (actions$ = inject(Actions), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(mapActions.addEvent),
            concatMap((action) => eventService.addEvent(
                action.title,
                action.city,
                action.country,
                action.category,
                action.longitude,
                action.latitude,
                action.mediaFile
            ).pipe(
                map(eventDetail => mapActions.addEventSuccess({eventDetail: eventDetail})),
                catchError((error) => {
                    console.error(error);
                    return of(mapActions.addEventFailure({title: action.title}));
                })
            ))
        );
    },
    {functional: true}
);

const loadEventsEffect = createEffect(
    (actions$ = inject(Actions), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(mapActions.loadEvents),
            switchMap(() => eventService.listEvents().pipe(
                map(events => mapActions.loadEventsSuccess({events: events})),
                catchError((error) => {
                    console.error(error);
                    return of(mapActions.loadEventsFailure());
                })
            ))
        );
    },
    {functional: true}
);

const addEventFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(mapActions.addEventFailure),
            tap(({title}) => toastMessageService.displayError(`Erreur de création de l'évènement "${title}".`))
        );
    },
    {functional: true, dispatch: false}
);

const loadEventsFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(mapActions.loadEventsFailure),
            tap(() => toastMessageService.displayError("Erreur de chargement des évènements."))
        );
    },
    {functional: true, dispatch: false}
);

const navigateHomeAfterAddEventEffect = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(mapActions.addEventSuccess),
            filter(() => router.url.startsWith("/event-creation")),
            tap(() => router.navigate([""]))
        );
    },
    {functional: true, dispatch: false}
);

export const mapEffects = {
    addEventEffect,
    loadEventsEffect,
    addEventFailureToastEffect,
    loadEventsFailureToastEffect,
    navigateHomeAfterAddEventEffect
};
