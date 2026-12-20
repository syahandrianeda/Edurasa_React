import { createCrudProvider } from "~/crud/crud-template-provider";
import type { AksesUpdateRaportServiceInterface } from "~/domain/interfaces/akses-update-raport-service-interface";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";


export const {
    CrudProvider: CrudAksesUpdateRaport,
    useCrud: useCrudAksesUpdateRaport,
} = createCrudProvider<AksesUpdateRaportSheetType, AksesUpdateRaportServiceInterface>()