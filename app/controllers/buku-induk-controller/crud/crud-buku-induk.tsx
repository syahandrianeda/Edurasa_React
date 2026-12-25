import { createCrudProvider } from "~/crud/crud-template-provider";
import type { RaportToBukuindukServieInterface } from "~/domain/interfaces/raport-to-buku-service-interface";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export const {
    CrudProvider: CrudBukuInduk,
    useCrud: useCrudBukuInduk,
} = createCrudProvider<BukuIndukSheetType, RaportToBukuindukServieInterface>()