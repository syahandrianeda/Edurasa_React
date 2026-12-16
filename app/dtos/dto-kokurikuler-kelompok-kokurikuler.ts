import type { KelompokKokurikulerAppType, KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";
import type { User } from "~/types";
import type { KoleksiDataSubTemaKokurikuler } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { numberArrayToString, resolveNumber, resolveString, stringToArrayNumber } from "./_resolver";

export default class 
{
    static fromSheet(data:KelompokKokurikulerSheetType):KelompokKokurikulerAppType{
        return {
            idbaris             : resolveNumber(data.idbaris),
            rombel              : resolveString(data.rombel) ,
            user_id             : resolveNumber(data.user_id),
            oleh                : resolveString(data.oleh),
            kokurikuler_kegiatan_id : stringToArrayNumber(data.kokurikuler_kegiatan_id )
        }
    }

    static arrayFromSheet(data:KelompokKokurikulerSheetType[]):KelompokKokurikulerAppType[]{
        return data.map(this.fromSheet);
    }

    static toSheet(data:KelompokKokurikulerAppType):KelompokKokurikulerSheetType{
        return {
            idbaris: data.idbaris,
            rombel:  data.rombel,
            user_id: data.user_id,
            oleh:  data.oleh,
            kokurikuler_kegiatan_id: numberArrayToString(data.kokurikuler_kegiatan_id)
        }
    }

    static arrayToSheet(data:KelompokKokurikulerAppType[]):KelompokKokurikulerSheetType[]{
        return data.map(this.toSheet);
    }

    static arrayFromKoleksiDataSubTemaKokurikulerToKelompokKokurikulerSheetType(
        data:KoleksiDataSubTemaKokurikuler[],
        currentUser:Pick<User, "id" | "name">
    ):KelompokKokurikulerSheetType[]{
        const kegiatanByRombel = new Map<string, Set<number>>();

        for (const subtema of data) {
            for (const jenisKegiatan of subtema.data_jenis_kegiatan) {
                for (const kegiatan of jenisKegiatan.data_kegiatan) {
                    for (const rombel of kegiatan.member_rombel) {
                        let idKegiatan = kegiatanByRombel.get(rombel);
                        if (!idKegiatan) {
                            idKegiatan = new Set<number>();
                            kegiatanByRombel.set(rombel, idKegiatan);
                        }
                        idKegiatan.add(kegiatan.idbaris_kegiatan);
                    }
                }
            }
        }

        return Array.from(kegiatanByRombel, ([rombel, idKegiatan])=>({
            idbaris: 0,
            rombel,
            user_id: currentUser.id,
            oleh: currentUser.name,
            kokurikuler_kegiatan_id: numberArrayToString([...idKegiatan])
        }));
    }
}