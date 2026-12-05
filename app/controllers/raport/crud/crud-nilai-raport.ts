import { createCrudProvider } from "~/crud/crud-template-provider";
import type { NilaiRaportServiceInterface } from "~/domain/interfaces/nilai-raport-service-interface";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export const {
    CrudProvider: CrudNilaiRaport,
    useCrud: useCrudNilaiRaport,
} = createCrudProvider<NilaiRaportSheetType, NilaiRaportServiceInterface>()