import { createCrudProvider } from "~/crud/crud-template-provider";
import type { KelompokKokurikulerServiceInterface } from "~/domain/interfaces/kelompok-kokurikuler-service-interface";

import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";

export const {
    CrudProvider: CrudKelompokKokurikuler,
    useCrud: useCrudKelompokKokurikuler,
} = createCrudProvider<KelompokKokurikulerSheetType, KelompokKokurikulerServiceInterface>()