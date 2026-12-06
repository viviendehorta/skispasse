import {CommonModule} from "@angular/common";
import {ChangeDetectionStrategy, Component, computed, effect, inject, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {Store} from "@ngrx/store";
import {Feature, MapBrowserEvent, View} from "ol";
import {apply} from "ol-mapbox-style";
import {FeatureLike} from "ol/Feature";
import {Point} from "ol/geom";
import VectorLayer from "ol/layer/Vector";
import OLMap from "ol/Map";
import {fromLonLat, toLonLat} from "ol/proj";
import {Cluster} from "ol/source";
import VectorSource from "ol/source/Vector";
import {Icon, Style} from "ol/style";
import {from} from "rxjs";
import {environment} from "../../../environments/environment";
import {appActions, appFeature} from "../../core/app-store";
import {EventDetail} from "../../model/event-detail.model";

@Component({
    templateUrl: "./event-map.component.html",
    selector: "sk-events-map",
    styleUrls: ["./event-map.component.scss"],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        CommonModule,
    ]
})
export class EventMapComponent implements OnInit {
    readonly baseMarkerPath = "/assets/map-markers/unselected.png";
    readonly selectedMarkerPath = "/assets/map-markers/selected.png";
    readonly groupMarkerPath = "/assets/map-markers/group.png";

    readonly mapId = "eventsMap";
    readonly initialZoom = 1;
    readonly defaultMapCenterLonLat = [3.162845, 46.990896];
    readonly minDistanceInPixelsBetweenClusters = 32;
    readonly distanceInPixelAroundMarker = 3;
    readonly mapAnimationDuration = 1000;

    private readonly appStore = inject(Store);
    private readonly router = inject(Router);

    protected readonly isSelectingLocation = this.appStore.selectSignal(appFeature.selectIsSelectingLocation);
    protected readonly isLoadingEvents = this.appStore.selectSignal(appFeature.selectIsLoadingEvents);
    protected readonly isAddingEvent = this.appStore.selectSignal(appFeature.selectIsAddingEvent);
    private readonly events = this.appStore.selectSignal(appFeature.selectFilteredEvents);
    private readonly selectedEventDetail = this.appStore.selectSignal(appFeature.selectSelectedEventDetail);
    private readonly selectedEventId = computed(() => this.selectedEventDetail()?.id ?? null);

    private readonly syncMarkersWithEvents = effect(() => this.displayEventsOnMap(this.events()));

    private readonly syncMarkerHighlightWithSelection = effect(() => this.refreshMarkerStyles(this.selectedEventId()));

    map: OLMap;

    eventMarkersLayer: VectorLayer;
    eventMarkersSource: VectorSource;

    constructor() {
        this.configureMapLayers();
    }

    ngOnInit(): void {
        from(apply(new OLMap({
            view: new View({
                constrainResolution: true,
                center: fromLonLat(this.defaultMapCenterLonLat),
                zoom: this.initialZoom,
            })
        }), environment.mapStyleLink)).subscribe(styledMap => {
            let map = styledMap as OLMap;
            map.setTarget(this.mapId);
            map.addLayer(this.eventMarkersLayer);
            this.map = map;
            this.initMapInteractions();
        });

        this.appStore.dispatch(appActions.loadEvents());
    }

    private initMapInteractions() {
        this.map.on("click", (mapClickEvent: MapBrowserEvent) => {
            if (this.isSelectingLocation()) {
                const [longitude, latitude] = toLonLat(mapClickEvent.coordinate);
                this.router.navigate(["event-creation"], {queryParams: {lon: longitude, lat: latitude}});
            } else {
                let markerFeaturesAtPixelClicked: FeatureLike[] = this.map.getFeaturesAtPixel(mapClickEvent.pixel, {
                    layerFilter: layer => layer === this.eventMarkersLayer,
                    hitTolerance: this.distanceInPixelAroundMarker
                });

                if (markerFeaturesAtPixelClicked.length) {
                    let groupFeatureCandidates = markerFeaturesAtPixelClicked[0].get('features') as FeatureLike[];
                    if (groupFeatureCandidates.length > 1) { //marker group => various event markers
                        this.map.getView().animate({
                            center: mapClickEvent.coordinate,
                            zoom: this.map.getView().getZoom() ? this.map.getView().getZoom()! + 2 : this.initialZoom + 2,
                            duration: this.mapAnimationDuration
                        });
                    } else if (groupFeatureCandidates.length === 1) { //single marker
                        const eventId = groupFeatureCandidates[0].get("eventId") as string;
                        this.selectEvent(eventId);
                    }
                } else { //clear selection
                    this.resetEventSelection();
                }
            }
        });
    }

    private toEventMarker(event: EventDetail): Feature<Point> {
        return new Feature<Point>({
            geometry: new Point(fromLonLat([event.location.longitude, event.location.latitude])),
            eventId: event.id,
        });
    }

    private buildMarkerStyle(iconPath: string): Style {
        return new Style({
            image: new Icon({
                src: iconPath,
                anchor: [0.5, 1],
                opacity: 1
            })
        });
    }

    private selectEvent(eventId: string) {
        this.router.navigate(["/event-detail", eventId]);
    }

    private refreshMarkerStyles(selectedEventId: string | null) {
        //do not remove the unused selectedEventId parameter: it makes the effect track the selection. Without it, markers are no longer highlighted
        this.eventMarkersLayer.changed();
    }

    private displayEventsOnMap(events: EventDetail[]) {
        this.eventMarkersSource.clear();
        this.eventMarkersSource.addFeatures(events.map(event => this.toEventMarker(event)));
    }

    private configureMapLayers(): void {
        this.eventMarkersSource = new VectorSource({features: []});
        this.eventMarkersLayer = new VectorLayer({
            source: new Cluster({
                distance: this.minDistanceInPixelsBetweenClusters,
                source: this.eventMarkersSource
            }),
            style: (clusterFeature) => {
                const clusteredFeatures = clusterFeature.get('features') as Feature[];
                let markerImagePath;
                if (clusteredFeatures.length > 1) { // Several trainers in the cluster, use group icon
                    markerImagePath = this.groupMarkerPath;
                } else { //mono marker
                    let feature = clusteredFeatures[0];
                    if (feature.get("eventId") === this.selectedEventId()) { //selected marker
                        markerImagePath = this.selectedMarkerPath;
                    } else { //normal marker
                        markerImagePath = this.baseMarkerPath;
                    }
                }
                return this.buildMarkerStyle(markerImagePath);
            }
        });
    }

    private resetEventSelection() {
        if (this.selectedEventId()) {
            this.router.navigate([""]);
        }
    }
}
