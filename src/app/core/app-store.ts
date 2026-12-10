import {inject} from "@angular/core";
import {formatDate} from "@angular/common";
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
import {MediaType} from "../model/media-type.model";
import {CategoryService} from "./service/category.service";
import {CountryService} from "./service/country.service";
import {EventService} from "./service/event.service";
import {MediaTypeService} from "./service/media-type.service";
import {ToastMessageService} from "../design-system/toast/toast-message.service";

const {selectRouteParam, selectQueryParam, selectUrl} = getRouterSelectors();

export interface AppState {
    events: EventDetail[],
    countries: Country[],
    countryCodeFilter: string[],
    categories: Category[],
    categoryCodeFilter: string[],
    startDateFilter: string | null,
    endDateFilter: string | null,
    mediaTypes: MediaType[],
    isEventCreationPending: boolean,
    isSelectingLocation: boolean,
}

const initialState: AppState = {
    events: [],
    countries: [],
    countryCodeFilter: [],
    categories: [],
    categoryCodeFilter: [],
    startDateFilter: null,
    endDateFilter: null,
    mediaTypes: [],
    isEventCreationPending: false,
    isSelectingLocation: false,
};

export const appActions = createActionGroup({
    source: 'Map',
    events: {
        submitEventCreation: props<{ eventCreation: EventCreation }>(),
        submitEventCreationSuccess: props<{ eventDetail: EventDetail }>(),
        submitEventCreationFailure: props<{ title: string }>(),

        loadEvents: emptyProps(),
        loadEventsSuccess: props<{ events: EventDetail[] }>(),
        loadEventsFailure: emptyProps(),

        loadCountries: emptyProps(),
        loadCountriesSuccess: props<{ countries: Country[] }>(),
        loadCountriesFailure: emptyProps(),

        loadCategories: emptyProps(),
        loadCategoriesSuccess: props<{ categories: Category[] }>(),
        loadCategoriesFailure: emptyProps(),

        loadMediaTypes: emptyProps(),
        loadMediaTypesSuccess: props<{ mediaTypes: MediaType[] }>(),
        loadMediaTypesFailure: emptyProps(),

        toggleSelectingLocation: emptyProps(),

        setCountryFilter: props<{ countryCodes: string[] }>(),
        setCategoryFilter: props<{ categoryCodes: string[] }>(),
        setStartDateFilter: props<{ startDate: string | null }>(),
        setEndDateFilter: props<{ endDate: string | null }>(),
    },
});

export const appFeature = createFeature({
    name: 'App',
    reducer: createReducer(
        initialState,
        on(appActions.submitEventCreation, (state, {}) => {
            return produce(state, draft => {
                draft.isEventCreationPending = true;
            });
        }),
        on(appActions.submitEventCreationSuccess, (state, {eventDetail}) => {
            return produce(state, draft => {
                draft.events = [...state.events, eventDetail];
                draft.isEventCreationPending = false;
            });
        }),
        on(appActions.loadEventsSuccess, (state, {events}) => {
            return produce(state, draft => {
                draft.events = events;
            });
        }),
        on(appActions.submitEventCreationFailure, (state) => {
            return {
                ...state,
                isEventCreationPending: false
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
        on(appActions.loadMediaTypesSuccess, (state, {mediaTypes}) => {
            return produce(state, draft => {
                draft.mediaTypes = mediaTypes;
            });
        }),
        on(appActions.setCategoryFilter, (state, {categoryCodes}) => {
            return produce(state, draft => {
                draft.categoryCodeFilter = categoryCodes;
            });
        }),
        on(appActions.setStartDateFilter, (state, {startDate}) => {
            return produce(state, draft => {
                draft.startDateFilter = startDate;
            });
        }),
        on(appActions.setEndDateFilter, (state, {endDate}) => {
            return produce(state, draft => {
                draft.endDateFilter = endDate;
            });
        }),
    ),
    extraSelectors: ({selectEvents, selectCountries, selectCountryCodeFilter, selectCategoryCodeFilter, selectStartDateFilter, selectEndDateFilter, selectMediaTypes}) => ({
        selectIsContentPanelOpen: createSelector(
            selectUrl,
            (url): boolean => !!url && url !== "/"
        ),
        selectIsEventDetailOpen: createSelector(
            selectRouteParam("eventId"),
            (eventId): boolean => !!eventId
        ),
        selectIsDialogOpen: createSelector(
            selectUrl,
            selectRouteParam("eventId"),
            (url, eventId): boolean => !!url && url !== "/" && !eventId
        ),
        selectFilteredEvents: createSelector(
            selectEvents,
            selectCountryCodeFilter,
            selectCategoryCodeFilter,
            selectStartDateFilter,
            selectEndDateFilter,
            (events, countryCodeFilter, categoryCodeFilter, startDateFilter, endDateFilter): EventDetail[] => events
                .filter(event => !countryCodeFilter.length || countryCodeFilter.includes(event.countryCode))
                .filter(event => !categoryCodeFilter.length || (!!event.categoryCode && categoryCodeFilter.includes(event.categoryCode)))
                .filter(event => {
                    const eventDay = formatDate(event.eventDate, "yyyy-MM-dd", "en");
                    return (!startDateFilter || eventDay >= startDateFilter) && (!endDateFilter || eventDay <= endDateFilter);
                })
        ),
        selectMediaTypeCodes: createSelector(
            selectMediaTypes,
            (mediaTypes): string[] => mediaTypes.map(mediaType => mediaType.code)
        ),
        selectAcceptedMediaContentTypes: createSelector(
            selectMediaTypes,
            (mediaTypes): string => mediaTypes.flatMap(mediaType => mediaType.contentTypes).join(",")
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

const submitEventCreationEffect = createEffect(
    (actions$ = inject(Actions), eventService = inject(EventService)) => {
        return actions$.pipe(
            ofType(appActions.submitEventCreation),
            concatMap(({eventCreation}) => eventService.createEvent(eventCreation).pipe(
                map(eventDetail => appActions.submitEventCreationSuccess({eventDetail: eventDetail})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.submitEventCreationFailure({title: eventCreation.title}));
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

const loadMediaTypesEffect = createEffect(
    (actions$ = inject(Actions), mediaTypeService = inject(MediaTypeService)) => {
        return actions$.pipe(
            ofType(appActions.loadMediaTypes),
            switchMap(() => mediaTypeService.listMediaTypes().pipe(
                map(mediaTypes => appActions.loadMediaTypesSuccess({mediaTypes})),
                catchError((error) => {
                    console.error(error);
                    return of(appActions.loadMediaTypesFailure());
                })
            ))
        );
    },
    {functional: true}
);

const submitEventCreationFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.submitEventCreationFailure),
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

const loadMediaTypesFailureToastEffect = createEffect(
    (actions$ = inject(Actions), toastMessageService = inject(ToastMessageService)) => {
        return actions$.pipe(
            ofType(appActions.loadMediaTypesFailure),
            tap(() => toastMessageService.displayError("Erreur de chargement des types de médias."))
        );
    },
    {functional: true, dispatch: false}
);

const navigateHomeAfterEventCreationEffect = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(appActions.submitEventCreationSuccess),
            filter(() => router.url.startsWith("/event-creation")),
            tap(() => router.navigate([""]))
        );
    },
    {functional: true, dispatch: false}
);

export const appEffects = {
    submitEventCreationEffect,
    loadEventsEffect,
    loadCountriesEffect,
    loadCategoriesEffect,
    loadMediaTypesEffect,
    submitEventCreationFailureToastEffect,
    loadEventsFailureToastEffect,
    loadCountriesFailureToastEffect,
    loadCategoriesFailureToastEffect,
    loadMediaTypesFailureToastEffect,
    navigateHomeAfterEventCreationEffect
};
