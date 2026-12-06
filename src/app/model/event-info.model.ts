import {LonLat} from "./lonlat.model";
import {EventMedia} from "./media.model";

export interface EventInfo {
    title: string
    location: LonLat
    media: EventMedia
    categoryCode: string | null
    created: string
    address: string
    eventDate: string
    city: string,
    country: string
}
