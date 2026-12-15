import { createCrudProvider } from "~/crud/crud-template-provider";
import type { DataKokurikulerServiceInterface } from "~/domain/interfaces/data-kokurikuler-service-interface";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";

export const {
    CrudProvider: CrudDataKokurikuler,
    useCrud: useCrudDataKokurikuler,
} = createCrudProvider<DataKokurikulerSheetType, DataKokurikulerServiceInterface>()