import { describe, expect, it } from "vitest";
import {
    CurrentSettingRaportJenjang,
    CurrentSettingRaportRombel
} from "~/context-reduct/selectores/setting-raport-selector";
import type { RootState } from "~/context-reduct/store";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

const setting = (rombel: string, idbaris: number): SettingRaportSheetType => ({
    idbaris,
    rombel,
    titimangsa_raport: "2026-06-19",
    refrensi_deskripsi_mapel: "[]",
    kepsek_name: "",
    kepsek_nip: "",
    walikelas_name: "",
    walikelas_nip: "",
    useTtd_walas: 0,
    useTtd_kepsek: 0,
    useStempel: 0,
    hasRegisteredMapel: 0
});

const stateFor = (rombel: string): RootState => ({
    settingRaport: {
        data: [
            {jenjang: 7, data: [setting("7A", 1)]},
            {jenjang: 8, data: [setting("8A", 2)]}
        ]
    },
    fokusRombel: {value: rombel}
} as unknown as RootState);

describe("setting raport selectors", () => {
    it("selects the active rombel from its matching jenjang", () => {
        const state = stateFor("8A");

        expect(CurrentSettingRaportRombel(state)).toMatchObject({
            idbaris: 2,
            rombel: "8A"
        });
    });

    it("returns settings only from the active jenjang", () => {
        const state = stateFor("8A");

        expect(CurrentSettingRaportJenjang(state)).toMatchObject([
            {idbaris: 2, rombel: "8A"}
        ]);
    });
});
