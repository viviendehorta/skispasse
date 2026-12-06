import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import {map, Observable} from "rxjs";
import {EVENT_URL} from "../../constants";
import {EventCreation} from "../../model/event-creation.model";
import {EventDetail} from "../../model/event-detail.model";

@Service()
export class EventService {

    http = inject(HttpClient);

    listEvents(): Observable<EventDetail[]> {
        return this.http.get<any[]>(`${EVENT_URL}/list`).pipe(
            map(rawEvents => rawEvents.map(rawEvent => {
                    return this.toEventDetail(rawEvent);
                })
            )
        );
    }

    private toEventDetail(rawEvent: any) {
        return {
            ...rawEvent,
            countryCode: rawEvent.country,
            categoryCode: rawEvent.category,
            media: {
                type: rawEvent.mediaType,
                contentType: rawEvent.mediaContentType,
                url: `http://localhost:8080${rawEvent.mediaUri}`,
            }
        };
    }

    submitEventCreation(eventCreation: EventCreation): Observable<EventDetail> {
        const {mediaFile, ...eventData} = eventCreation;
        const formData = new FormData();
        formData.append("event_data", new Blob([JSON.stringify(eventData)], {type: "application/json"}));
        formData.append("media_file", mediaFile, mediaFile.name);
        return this.http.post<EventDetail>(`${EVENT_URL}/create`, formData).pipe(
            map(rawEvent => this.toEventDetail(rawEvent))
        );
    }
}
