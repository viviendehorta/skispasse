import {EnvironmentProviders, makeEnvironmentProviders} from "@angular/core";
import {MessageService} from "primeng/api";
import {providePrimeNG} from "primeng/config";
import {primengPreset} from "./theme/primeng-preset";

export function provideDesignSystem(): EnvironmentProviders {
    return makeEnvironmentProviders([
        providePrimeNG({
            theme: {
                preset: primengPreset,
            },
            translation: {
                dayNamesMin: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
                monthNames: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
                monthNamesShort: ["jan", "fév", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"],
            },
            license: "eyJpZCI6IjkzMzY0ZWZjLWZhMTMtNGI3ZC04ZWQ3LTMzOWY5NDZkYTRhNyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTU5NjYxOTksImV4cCI6MTgyNzUwMjE5OX0.rKodG6CJiAVXk8ame6p5ZLVFTyFxU0RcfnmhN6pfvFrSiuw-G-1aL6kuJB8obnZjhcC6HtwuRCiPsbh4z4bXCw"
        }),
        MessageService,
    ]);
}
