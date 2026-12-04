import {ChangeDetectionStrategy, Component, input, output} from "@angular/core";
import {FileSelectEvent, FileUpload} from "primeng/fileupload";

@Component({
    selector: "ds-file-upload",
    templateUrl: "./ds-file-upload.component.html",
    styleUrl: "./ds-file-upload.component.scss",
    imports: [
        FileUpload,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class DsFileUploadComponent {
    readonly accept = input<"image/jpeg,video/mp4">();
    readonly maxFileSize = input<number>();
    readonly chooseLabel = input<string>();

    readonly fileSelected = output<File | null>();

    protected onSelect(fileSelectEvent: FileSelectEvent): void {
        const [selectedFile] = fileSelectEvent.currentFiles;
        this.fileSelected.emit(selectedFile ?? null);
    }
}
