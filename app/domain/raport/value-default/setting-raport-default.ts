import { useAppSelector } from "~/context-reduct/hook";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { currentTapelProperties } from "~/lib/current-tapel";
import { getDateOfWeek } from "~/lib/date-helper";
import type { RefrensiDeskripsiMapel, SettingRaportAppType } from "~/types/raport/setting-raport-type";

export function useSettingRaportDefault(): SettingRaportAppType {
    const rombel = useAppSelector((state) => state.fokusRombel.value);
    const user = useAppSelector((state) => state.auth.user);
    const mapelRapor = useAppSelector(MapelRaportCurrentRombel);
    const refrensi_deskripsi_mapel:RefrensiDeskripsiMapel[] = mapelRapor ? mapelRapor.data.map(mapel=>{
        return {
            kode_mapel: mapel.kode,
            mapel_name: mapel.nama_mapel,
            kompetensi: 'tp'
        }
    }) :[]
    const currentSemester = currentTapelProperties({ variant: "getSemester" });
    const bulanRaport_noBulan = currentSemester === 1 ? 12 : 6;
    const titimangsa_default = getDateOfWeek(new Date().getFullYear(), bulanRaport_noBulan, 3, 5) || new Date();
    // const kompetensi_selected: SettingRaportAppType["kompetensi_selected"] = "tp";
    const walikelas = user?.friends?.find(s=>s.kode_mapel_ampu === rombel);
    return {
        idbaris: 0,
        rombel: rombel ?? "",
        // kompetensi_selected,
        titimangsa_raport: titimangsa_default,
        refrensi_deskripsi_mapel,
        kepsek_name: user?.kepsek_name ?? "",
        kepsek_nip: user?.kepsek_nip ?? "",
        walikelas_name: walikelas?.name ?? "",
        walikelas_nip: walikelas?.nip ?? '',
        useTtd_kepsek: false,
        useTtd_walas: false,
        useStempel: false,
        hasRegisteredMapel: mapelRapor?.hasRegistered ?? false
    };
}
