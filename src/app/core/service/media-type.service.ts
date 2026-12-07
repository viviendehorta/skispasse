import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import {Observable} from "rxjs";
import {MEDIA_TYPE_URL} from "../../constants";
import {MediaType} from "../../model/media-type.model";

@Service()
export class MediaTypeService {

    private readonly http = inject(HttpClient);

    listMediaTypes(): Observable<MediaType[]> {
        return this.http.get<MediaType[]>(`${MEDIA_TYPE_URL}/list`);
    }
}
