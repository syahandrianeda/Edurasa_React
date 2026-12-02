import { createCrudProvider } from "~/crud/crud-template-provider";
import type KktpService from "~/infrastructures/services/kktp-service";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";

export const {
    CrudProvider: KktpCrudProvider,
    useCrud: useKktpCrudProvider,
} = createCrudProvider<KktpSheetType, KktpService>()