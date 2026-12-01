import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import {map, Observable} from "rxjs";
import {environment} from "../../../environments/environment";
import {EventDetail} from "../../model/event-detail.model";

@Service()
export class EventService {

    http = inject(HttpClient);

    listEvents(): Observable<EventDetail[]> {
        return this.http.get<any[]>(`${environment.serverUrl}/api/public/event/list`).pipe(
            map(rawEvents => rawEvents.map(rawEvent => {
                    return this.toEventDetail(rawEvent);
                })
            )
        );
    }

    private toEventDetail(rawEvent: any) {
        return {
            ...rawEvent,
            media: {
                type: rawEvent.mediaType,
                contentType: rawEvent.mediaContentType,
                url: `http://localhost:8080${rawEvent.mediaUri}`,
            }
        };
    }

    addEvent(
        title: string, city: string, country: string, category: string, longitude: number, latitude: number, mediaFile: File): Observable<EventDetail> {
        const eventData = {title, city, country, category, longitude, latitude};
        const formData = new FormData();
        formData.append("event_data", new Blob([JSON.stringify(eventData)], {type: "application/json"}));
        formData.append("media_file", mediaFile, mediaFile.name);
        return this.http.post<EventDetail>(`${environment.serverUrl}/api/public/event/create`, formData).pipe(
            map(rawEvent => this.toEventDetail(rawEvent))
        );
    }
}
