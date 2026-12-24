import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { DeskripsiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { TypeStrukturRefrenceDescription } from "../TypeStrukturRefrenceDescription";
import type { ProviderKompetensi, RefrencePredikatFromRaportAsal } from "./provider-kompetensi-deskripsi";
import {
    functionGetDescriptionString,
    type DataSettingOlahDeskripsiType,
    type SettingMapelDeskripsi
} from "./setting-olah-deskripsi";

export interface RaportSiapDeskripsiIndex {
    idbaris: number;
    deskripsiByKode: ReadonlyMap<string, DeskripsiRaportAppType>;
}

type SourceRaportAsalIndex = Pick<
    ProviderKompetensi,
    "kompetensiSelected" | "refrence_descriptionMapper" | "nilaiRaportMapper"|"resource_description"
>;

export default class DataSettingOlahDeskripsiTypeBuilder {
    static build(
        mapelRaportByKode: ReadonlyMap<string, jp_mapelApp>,
        siswaById: ReadonlyMap<number, SiswaWithValidation>,
        raportSiapBySiswaId: ReadonlyMap<number, RaportSiapDeskripsiIndex>,
        kompetensiSelected: TypeStrukturRefrenceDescription,
        kodeMapel: string | undefined,
        sourceRaportAsal?: SourceRaportAsalIndex,
    ): DataSettingOlahDeskripsiType[] {
        if (!kodeMapel) return [];

        const mapel = mapelRaportByKode.get(kodeMapel);
        if (!mapel) return [];
        if (sourceRaportAsal && sourceRaportAsal.kompetensiSelected !== kompetensiSelected) {
            throw new Error("Referensi raport asal tidak sesuai dengan kompetensi yang dipilih.");
        }

        return mapel.data_students.map(mapelSiswa => {
            const siswa = siswaById.get(mapelSiswa.id);
            if (!siswa) {
                throw new Error(`Siswa ${mapelSiswa.id} dari mapel ${kodeMapel} tidak ditemukan pada data siswa tervalidasi.`);
            }

            const raportSiapSiswa = raportSiapBySiswaId.get(mapelSiswa.id);
            const dataDeskripsiTersimpan = raportSiapSiswa?.deskripsiByKode.get(kodeMapel);
            const dataSiap: SettingMapelDeskripsi = {
                kode: kodeMapel,
                nilai_raport: sourceRaportAsal?.nilaiRaportMapper.get(mapelSiswa.id) ?? null,
                id_max: null,
                id_min: null,
                predikat_max: "",
                predikat_min: "",
                description_max: "",
                description_min: "",
                predikat_mapel: "",
                deskripsi: "",
                // ...dataDeskripsiTersimpan,
                // mapel,
                // kompetensi_selected: kompetensiSelected,
                mapel, 
                nama_mapel:mapel.nama_mapel,
                kompetensi_selected:kompetensiSelected, 
                ...dataDeskripsiTersimpan
            };

            const foundDeskripsiAsal = sourceRaportAsal?.refrence_descriptionMapper.get(mapelSiswa.id);
            let kompetensiMaks: RefrencePredikatFromRaportAsal | undefined;
            let kompetensiMin: RefrencePredikatFromRaportAsal | undefined;

            for (const referensi of foundDeskripsiAsal ?? []) {
                if (referensi.isMax && !kompetensiMaks) kompetensiMaks = referensi;
                if (referensi.isMin && !kompetensiMin) kompetensiMin = referensi;
                if (kompetensiMaks && kompetensiMin) break;
            }

            const isEqualToRefrenceKompetensi = kompetensiSelected === dataSiap.kompetensi_type;
            const hasNoCompetencySelection = dataSiap.id_max == null && dataSiap.id_min == null;
            const shouldUseReference = !dataDeskripsiTersimpan || !isEqualToRefrenceKompetensi || hasNoCompetencySelection;
            const data: SettingMapelDeskripsi = shouldUseReference
                ? {
                    ...dataSiap,
                    id_max: kompetensiMaks?.id ?? null,
                    id_min: kompetensiMin?.id ?? null,
                    predikat_max: kompetensiMaks?.predikat ?? "Baik",
                    predikat_min: kompetensiMin?.predikat ?? "Cukup",
                    description_max: kompetensiMaks?.description ?? "",
                    description_min: kompetensiMin?.description ?? "",
                    // kompetensi_type: kompetensiSelected,
                    kompetensi_selected: kompetensiSelected,
                    deskripsi: functionGetDescriptionString(
                        kompetensiMaks?.predikat ?? "",
                        kompetensiMaks?.description ?? "",
                        kompetensiMin?.predikat ?? "",
                        kompetensiMin?.description ?? "",
                    ),
                }
                : dataSiap;

            return {
                siswa,
                data,
                idbaris: raportSiapSiswa?.idbaris ?? 0,
                foundDeskripsiAsal,
                deskripsiExist: data.id_max != null || data.id_min != null,
                getDescriptionRaport: functionGetDescriptionString,
                option:sourceRaportAsal?.resource_description ?? []
            };
        });
    }
}
