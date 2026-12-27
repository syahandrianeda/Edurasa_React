import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import { resolveDate, resolveNumber, resolveNumberNull } from "./_resolver";
import { getNumberFromString } from "~/lib/get-number";
import { Agama } from "~/types/enums/agama";
import { getEnumKey } from "~/lib/get-enum-key";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoBukuInduk {
    static fromSheet(data:Record<string, any>):BukuIndukSheetType{
        const result:BukuIndukSheetType = Object.create(null);

        /** number|null */
        const keyNumberNull = [
            "PA", "PKN", "BINDO", "MTK", "IPA", "IPS", "IPAS", "SBDP", "RUPA", "PJOK", "BSUND", "BING", "PAI", "PKRIS", "PKATO","PHIND","PBUDH","PKONG",
            "PA_K", "PKN_K", "BINDO_K", "MTK_K", "IPA_K", "IPS_K", "IPAS_K", "SBDP_K", "RUPA_K", "PJOK_K", "BSUND_K", "BING_K","PAI_K", "PKRIS_K", "PKATO_K","PHIND_K","PBUDH_K","PKONG_K",
            "PA_kkm", "PKN_kkm", "BINDO_kkm", "MTK_kkm", "IPA_kkm", "IPS_kkm", "IPAS_kkm", "SBDP_kkm", "RUPA_kkm", "PJOK_kkm", "BSUND_kkm", "BING_kkm",
            "TINGGIBADAN_SEMESTER_1", "BERATBADAN_SEMESTER_1", "TINGGIBADAN_SEMESTER_2", "BERATBADAN_SEMESTER_2",
             "kdmaks_PKN", "kdmaks_BINDO", "kdmaks_MTK", "kdmaks_IPA", "kdmaks_IPS", "kdmaks_IPAS", "kdmaks_SBDP", "kdmaks_RUPA", "kdmaks_PJOK", "kdmaks_BSUND", "kdmaks_BING", "kdmaks_PAI", "kdmaks_PKRIS", "kdmaks_PKATO","kdmaks_PHIND","kdmaks_PBUDH","kdmaks_PKONG",
             "kdmin_PKN", "kdmin_BINDO", "kdmin_MTK", "kdmin_IPA", "kdmin_IPS", "kdmin_IPAS", "kdmin_SBDP", "kdmin_RUPA", "kdmin_PJOK", "kdmin_BSUND", "kdmin_BING", "kdmin_PAI", "kdmin_PKRIS", "kdmin_PKATO","kdmin_PHIND","kdmin_PBUDH","kdmin_PKONG",
        ]
        
        const keyNumber = ["Sakit", "Ijin", "Alpa", 'idbaris', 'tokensiswa', 'semester', 'jenjang'];
        

        const Tgl = ["TITIMANGSA_RAPORT","tanggal_lahir","masuk_tgl", "keluar_tgl",];
        const TextString = ['nama','aktif','tempat_lahir','gender','kelas_terakhir','awal_kelas','kurikulum','rombel','walikelas','walikelas_nip','kepsek','kepsek_nip',
            'PAI_predikat','PKRIS_predikat','PKATO_predikat','PHIND_predikat','PBUDH_predikat','PKHONG_predikat','PA_predikat','PKN_predikat','BINDO_predikat','MTK_predikat','IPA_predikat','IPAS_predikat','PJOK_predikat','SBDP_predikat','RUPA_predikat','BSUND_predikat','BING_predikat','KODING_predikat',
            'PAI_K_predikat','PKRIS_K_predikat','PKATO_K_predikat','PHIND_K_predikat','PBUDH_K_predikat','PKHONG_K_predikat','PA_K_predikat','PKN_K_predikat','BINDO_K_predikat','MTK_K_predikat','IPA_K_predikat','IPAS_K_predikat','PJOK_K_predikat','SBDP_K_predikat','RUPA_K_predikat','BSUND_K_predikat','BING_K_predikat','KODING_K_predikat',
            'PENDENGARAN','PENGLIHATAN','GIGI','KESEHATANLAIN','EKSKUL_1_NAMA','EKSKUL_1_NILAI','EKSKUL_1_KETERANGAN','EKSKUL_2_NAMA','EKSKUL_2_NILAI','EKSKUL_2_KETERANGAN','EKSKUL_3_NAMA','EKSKUL_3_NILAI','EKSKUL_3_KETERANGAN','PRESTASI_1_NAMA','PRESTASI_1_KETERANGAN','PRESTASI_2_NAMA','PRESTASI_2_KETERANGAN','PRESTASI_3_NAMA','PRESTASI_3_KETERANGAN', 'SARAN',
            'K1_predikat','K1_deskripsi','K2_predikat','K2_deskripsi',
            'deskripsi_kdmin_PAI','deskripsi_kdmin_PKRIS','deskripsi_kdmin_PKATO','deskripsi_kdmin_PHIND','deskripsi_kdmin_PBUDH','deskripsi_kdmin_PKHONG','deskripsi_kdmin_PA','deskripsi_kdmin_PKN','deskripsi_kdmin_BINDO','deskripsi_kdmin_MTK','deskripsi_kdmin_IPA','deskripsi_kdmin_IPAS','deskripsi_kdmin_PJOK','deskripsi_kdmin_SBDP','deskripsi_kdmin_RUPA','deskripsi_kdmin_BSUND','deskripsi_kdmin_BING','deskripsi_kdmin_KODING',
            'deskripsi_kdmaks_PAI','deskripsi_kdmaks_PKRIS','deskripsi_kdmaks_PKATO','deskripsi_kdmaks_PHIND','deskripsi_kdmaks_PBUDH','deskripsi_kdmaks_PKHONG','deskripsi_kdmaks_PA','deskripsi_kdmaks_PKN','deskripsi_kdmaks_BINDO','deskripsi_kdmaks_MTK','deskripsi_kdmaks_IPA','deskripsi_kdmaks_IPAS','deskripsi_kdmaks_PJOK','deskripsi_kdmaks_SBDP','deskripsi_kdmaks_RUPA','deskripsi_kdmaks_BSUND','deskripsi_kdmaks_BING','deskripsi_kdmaks_KODING',
            "PAI_deskripsi", "PKRIS_deskripsi", "PKATO_deskripsi", "PHIND_deskripsi", "PBUDH_deskripsi", "PKHONG_deskripsi", "PA_deskripsi", "PKN_deskripsi", "BINDO_deskripsi", "MTK_deskripsi", "IPA_deskripsi", "IPAS_deskripsi", "PJOK_deskripsi", "SBDP_deskripsi", "RUPA_deskripsi", "BSUND_deskripsi", "BING_deskripsi", "KODING_deskripsi",
            'PAI_K_deskripsi','PKRIS_K_deskripsi','PKATO_K_deskripsi','PHIND_K_deskripsi','PBUDH_K_deskripsi','PKHONG_K_deskripsi','PA_K_deskripsi','PKN_K_deskripsi','BINDO_K_deskripsi','MTK_K_deskripsi','IPA_K_deskripsi','IPAS_K_deskripsi','PJOK_K_deskripsi','SBDP_K_deskripsi','RUPA_K_deskripsi','BSUND_K_deskripsi','BING_K_deskripsi','KODING_K_deskripsi',
        ]
        const AgamaEnum = ['agama']
        for(const [key,value] of Object.entries(data)){
            if(keyNumberNull.includes(key)){
                (result as unknown as Record<string, number | null>)[key] = (!value )? null : resolveNumberNull(value, null);//getNumberFromString(value);
                continue;
            }
            if(keyNumber.includes(key)){
                 (result as unknown as Record<string, number>)[key] = resolveNumber(value);
                 continue;
            }
            if(Tgl.includes(key)){
                (result as unknown as Record<string, Date|null>)[key] = resolveDate(value)
                continue;
            }
            if(AgamaEnum.includes(key)){
                (result as unknown as Record<string, Agama>)[key] = (getEnumKey(Agama,value) || "Islam") as Agama
                continue;
            }
            if(TextString.includes(key)){
                (result as unknown as Record<string, string>)[key] = value

            }
        }
        return result;
    }
    static arrayFromSheet(data:Record<string, any>[]):BukuIndukSheetType[]{
        return data.map(this.fromSheet);
    }

    static toNilaiRaportApp(data:BukuIndukSheetType):NilaiRaportAppType|null{
        return null
    }

}