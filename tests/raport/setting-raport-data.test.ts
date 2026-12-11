import { describe, expect, it } from "vitest";
import { resolveSettingRaport } from "~/domain/raport/value-default/setting-raport-data";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";

const setting = (idbaris: number): SettingRaportAppType => ({
    idbaris,
    rombel: "7A",
    titimangsa_raport: new Date("2026-06-19"),
    refrensi_deskripsi_mapel: [],
    kepsek_name: "",
    kepsek_nip: "",
    walikelas_name: "",
    walikelas_nip: "",
    useTtd_walas: false,
    useTtd_kepsek: false,
    useStempel: false,
    hasRegisteredMapel: false
});

describe("resolveSettingRaport", () => {
    it("uses a persisted server setting before the default", () => {
        const serverSetting = setting(1);
        const defaultSetting = setting(0);

        expect(resolveSettingRaport(serverSetting, defaultSetting)).toBe(serverSetting);
    });

    it("uses the default when the server setting is missing or a placeholder", () => {
        const defaultSetting = setting(0);

        expect(resolveSettingRaport(undefined, defaultSetting)).toBe(defaultSetting);
        expect(resolveSettingRaport(setting(0), defaultSetting)).toBe(defaultSetting);
    });
});
