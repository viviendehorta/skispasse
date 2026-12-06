import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import {Observable} from "rxjs";
import {CATEGORY_URL} from "../../constants";
import {Category} from "../../model/category.model";

@Service()
export class CategoryService {

    private readonly http = inject(HttpClient);

    listCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(`${CATEGORY_URL}/list`);
    }
}
