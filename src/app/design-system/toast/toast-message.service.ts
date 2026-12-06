import {Injectable} from '@angular/core';
import {MessageService} from "primeng/api";

@Injectable({providedIn: "root"})
export class ToastMessageService {

    readonly defaultLifeTimeInMillis: number = 50000;

    constructor(private readonly messageService: MessageService) {
    }

    displayError(message: string, lifeTimeInMillis: number = this.defaultLifeTimeInMillis): void {
        this.addMessage(message, "error", lifeTimeInMillis);
    }

    displaySuccess(message: string, lifeTimeInMillis: number = this.defaultLifeTimeInMillis): void {
        this.addMessage(message, "success", lifeTimeInMillis);
    }

    displayInfo(message: string, lifeTimeInMillis: number = this.defaultLifeTimeInMillis): void {
        this.addMessage(message, "info", lifeTimeInMillis);
    }

    private addMessage(message: string, severity: "error" | "success" | "info", lifeTimeInMillis: number = this.defaultLifeTimeInMillis): void {
        this.messageService.add({
            detail: message,
            severity: severity,
            life: lifeTimeInMillis
        });
    }
}
