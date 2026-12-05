import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import {Observable} from "rxjs";
import {COUNTRY_URL} from "../../constants";
import {Country} from "../../model/country.model";

@Service()
export class CountryService {

    private readonly http = inject(HttpClient);

    listCountries(): Observable<Country[]> {
        return this.http.get<Country[]>(`${COUNTRY_URL}/list`);
    }
}
