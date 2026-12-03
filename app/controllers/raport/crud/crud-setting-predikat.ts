import { createCrudProvider } from "~/crud/crud-template-provider";
import type { SettingPredikatServiceInterface } from "~/domain/interfaces/setting-predikat-service-interface";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export const {
    CrudProvider: CrudSettingPredikat,
    useCrud: useCrudSettingPredikat,
} = createCrudProvider<SettingPredikatSheetType, SettingPredikatServiceInterface>()