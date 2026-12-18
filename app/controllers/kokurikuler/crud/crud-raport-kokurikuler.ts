import { createCrudProvider } from "~/crud/crud-template-provider";
import type { RaportKokurikulerServiceInterface } from "~/domain/interfaces/raport-kokurikuler-service-interface";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

export const {
    CrudProvider: CrudRaportKokurikuler,
    useCrud: useCrudRaportKokurikuler,
} = createCrudProvider<RaportKokurikulerSheetType, RaportKokurikulerServiceInterface>()