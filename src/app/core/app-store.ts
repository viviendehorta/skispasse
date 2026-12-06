import {inject} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {createActionGroup, createFeature, createReducer, createSelector, emptyProps, on, props} from "@ngrx/store";
import {produce} from "immer";
import {Router} from "@angular/router";
import {getRouterSelectors, routerNavigatedAction} from "@ngrx/router-store";
import {catchError, concatMap, filter, map, of, switchMap, tap} from "rxjs";
import {Category} from "../model/category.model";
import {Country} from "../model/country.model";
import {EventCreation} from "../model/event-creation.model";
import {EventDetail} from "../model/event-detail.model";
import {LonLat} from "../model/lonlat.model";
import {CategoryService} from "./service/category.service";
import {CountryService} from "./service/country.service";
import {EventService} from "./service/event.service";
import {ToastMessageService} from "../design-system/toast/toast-message.service";

const {selectRouteParam, selectQueryParam, selectUrl} = getRouterSelectors();

export interface AppState {
    events: EventDetail[],
    countries: Country[],
    countryCodeFilter: string[],
    categories: Category[],
    categoryCodeFilter: string[],
    isAddingEvent: boolean,
    isLoadingEvents: boolean,
    isSelectingLocation: boolean,
}

const initialState: AppState = {
    events: [],
    countries: [],
    countryCodeFilter: [],
    categories: [],
    categoryCodeFilter: [],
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

        loadCategories: emptyProps(),
        loadCategoriesSuccess: props<{ categories: Category[] }>(),
        loadCategoriesFailure: emptyProps(),

        toggleSelectingLocation: emptyProps(),

        setCountryFilter: props<{ countryCodes: string[] }>(),
        setCategoryFilter: props<{ categoryCodes: string[] }>(),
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
        on(appActions.setCountryFilter, (state, {countryCodes}) => {
            return produce(state, draft => {
                draft.countryCodeFilter = countryCodes;
            });
        }),
        on(appActions.loadCategoriesSuccess, (state, {categories}) => {
            return produce(state, draft => {
                draft.categories = categories;
            });
        }),
        on(appActions.setCategoryFilter, (state, {categoryCodes}) => {
            return produce(state, draft => {
                draft.categoryCodeFilter = categoryCodes;
            });
        }),
    ),
    extraSelectors: ({selectEvents, selectCountries, selectCountryCodeFilter, selectCategoryCodeFilter}) => ({
        selectIsContentPanelOpen: createSelector(
            selectUrl,
            (url): boolean => !!url && url !== "/"
        ),
        selectFilteredEvents: createSelector(
            selectEvents,
            selectCountryCodeFilter,
            selectCategoryCodeFilter,
            (events, countryCodeFilter, categoryCodeFilter): EventDetail[] => events
                .filter(event => !countryCodeFilter.length || countryCodeFilter.includes(event.countryCode))
                .filter(event => !categoryCodeFilter.length || (!!event.categoryCode && categoryCodeFilter.includes(event.categoryCode)))
        ),
        selectEventCountries: createSelector(
            selectCountries,
            selectEvents,
            (countries, events): Country[] =>
                countries.filter(country => events.some(event => event.countryCode === country.code))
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
            concatMap(({eventCreation}) => eventService.createEvent(eventCreation).pipe(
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
    (actions$ = inject(Actions), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(appActions.loadEvents),
            switchMap(() => eventService.listEvents().pipe(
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

const loadCategoriesEffect = createEffect(
    (actions$ = inject(Actions), categoryService = inject(CategoryService)) => {
        return actions$.pipe(
            ofType(appActions.loadCategories),
            switchMap(() => categoryService.listCategories().pipe(
                map(categories => appActions.loadCategoriesSuccess({categories})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.loadCategoriesFailure());
                })
            ))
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

const loadCategoriesFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.loadCategoriesFailure),
            tap(() => toastMessageService.displayError("Erreur de chargement des catégories."))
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
    loadCategoriesEffect,
    addEventFailureToastEffect,
    loadEventsFailureToastEffect,
    loadCountriesFailureToastEffect,
    loadCategoriesFailureToastEffect,
    navigateHomeAfterAddEventEffect
};
