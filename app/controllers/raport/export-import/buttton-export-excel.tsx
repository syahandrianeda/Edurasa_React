import { FileUp } from "lucide-react";
import * as React from "react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import type { TagihanHasDataResponse } from "~/domain/penilaian/type/tagihan-assesmen-type";
import { useExportTarget } from "~/layouts/exports/export-target-provider";
import { normalizeFileName } from "~/lib/normalized-filename";
import { cn } from "~/lib/utils";

export function ButtonExportExcel({ nama_file, nameRefTargget, className, labelName, disabled }: {  nama_file:string, nameRefTargget?:string, className?:string, labelName?:string, disabled?:boolean}) {
    const printRef = React.useRef<HTMLElement | null>(null);
    const { getTarget } = useExportTarget();
    
    const title = normalizeFileName(nama_file || 'File Export');
    const nameTarget = nameRefTargget ?? 'print-area-modal';
    const labelString = labelName ?? 'Export'

    const handleExport = () => {
        const target = getTarget(nameTarget);
        if (!target) return;
        printRef.current = target;
        import("~/export/excel/export-excel").then((exportToExcel) => {
            if (!printRef) return;
            exportToExcel.default(printRef, title);

        });
    };
    return (
        <ButtonCommitAwesome disabled={disabled} className={cn("px-4 py-0", className)} labelButton={labelString} onClick={handleExport} ><FileUp size={15}/></ButtonCommitAwesome>
    );
}
