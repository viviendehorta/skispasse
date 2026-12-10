import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {VgBufferingModule} from "@videogular/ngx-videogular/buffering";
import {VgControlsModule} from "@videogular/ngx-videogular/controls";
import {VgCoreModule} from "@videogular/ngx-videogular/core";
import {VgOverlayPlayModule} from "@videogular/ngx-videogular/overlay-play";

@Component({
    selector: "ds-video",
    templateUrl: "./ds-video.component.html",
    styleUrl: "./ds-video.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        VgCoreModule,
        VgOverlayPlayModule,
        VgBufferingModule,
        VgControlsModule,
    ]
})
export class DsVideoComponent {
    readonly url = input.required<string>();
}
