import {environment} from "../environments/environment";

//backend urls
export const API_URL = environment.serverUrl + "api";
export const API_PUBLIC_URL = API_URL + "/public";
export const EVENT_URL = API_PUBLIC_URL + "/event";
export const COUNTRY_URL = API_PUBLIC_URL + "/country";
export const CATEGORY_URL = API_PUBLIC_URL + "/category";
export const MEDIA_TYPE_URL = API_PUBLIC_URL + "/media-type";
