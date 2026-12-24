import type { DataDeskripsiRaportSheetType, DeskripsiRaportAppType, NilaiKeyMapel, NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import { resolveDate, resolveNumber, resolveString } from "./_resolver";
import { KoleksiMapel } from "~/domain/mapel/koleksi-mapel";
import { formatDateSheet } from "~/lib/date-helper";
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";
import DtoNilaiPengetahuanRaport from "./dto-nilai-pengetahuan-raport";
import DtoNilaiEkskul from "./dto-nilai-ekskul";
import DtoNilaiRiwayatKesehatan from "./dto-nilai-riwayat-kesehatan";
import type { BeratBadanIndukType, RekapAbsensiBukuIndukType, SaranBukuIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { PrestasiRaportInterface } from "~/domain/raport/types/PrestasiRaportInterface";
import DtoNilaiPrestasi from "./dto-nilai-prestasi-raport";

export default class DtoNilaiRaport{

    static fromSheetToNilaiRaportApp(data:NilaiRaportSheetType):NilaiRaportAppType{
        const keyKode = KoleksiMapel.map(m=>m.kode);
        const dataNilai = DtoNilaiRaport.getDataNilai(data);
        const dataEkskul = DtoNilaiEkskul.fromSheet(data);
        const dataTinggiBadan:TinggiBadangIndukType ={TINGGIBADAN_SEMESTER_1: resolveNumber(data.TINGGIBADAN_SEMESTER_1) || null, TINGGIBADAN_SEMESTER_2: resolveNumber(data.TINGGIBADAN_SEMESTER_2) || null };
        const dataBeratBadan:BeratBadanIndukType={BERATBADAN_SEMESTER_1: resolveNumber(data.BERATBADAN_SEMESTER_1) || null, BERATBADAN_SEMESTER_2: resolveNumber(data.BERATBADAN_SEMESTER_2) || null};
        
        const dataAbsensi:RekapAbsensiBukuIndukType = {
            Sakit: resolveNumber(data.Sakit)||null,
            Ijin: resolveNumber(data.Ijin)||null,
            Alpa: resolveNumber(data.Alpa) || null
        }
        const dataKesehatan = DtoNilaiRiwayatKesehatan.fromSheetToKesehatanRaportInterface(data);
        const dataDeskripsi:DeskripsiRaportAppType[]=  DtoNilaiPengetahuanRaport.fromSheetToDataRaportAppType(data, KoleksiMapel)
        const dataDeskripsiSpreadSheet:Partial<DataDeskripsiRaportSheetType>|undefined = DtoNilaiPengetahuanRaport.fromSheetToDataDeskripsiRaportSheetType(data);
        const TITIMANGSA_RAPORT = resolveDate(data.TITIMANGSA_RAPORT) ?? undefined;
        const dataPrestasi:PrestasiRaportInterface[] = DtoNilaiPrestasi.fromSheet(data);
        const Saran:SaranBukuIndukType = {SARAN:resolveString(data.SARAN)?? ''}
        
        return {
            idbaris: resolveNumber(data.idbaris),
            idsiswa: resolveNumber(data.idsiswa),
            namasiswa: resolveString(data.namasiswa),
            rombel: resolveString(data.rombel),
            nis: resolveString(data.nis),
            nisn: resolveString(data.nisn),
            semester: resolveNumber(data.semester),
            tapelshort: resolveNumber(data.tapelshort),
            tempatlahir: resolveString(data.tempatlahir),
            tanggallahir:resolveDate(data.tanggallahir),
            dataNilai,
            dataDeskripsiSpreadSheet,
            dataDeskripsi,
            TITIMANGSA_RAPORT,
            dataEkskul,
            dataKesehatan,
            dataTinggiBadan,
            dataBeratBadan,
            dataAbsensi,
            dataPrestasi,
            ...Saran
        }
    }
    
    static arrayFromSheetToNilaiRaportApp(data:NilaiRaportSheetType[]):NilaiRaportAppType[]{
        return data.map(this.fromSheetToNilaiRaportApp);
    }

    static getDataNilai(data:NilaiRaportSheetType):NilaiKeyMapel|undefined{
        const keyKode = KoleksiMapel.map(m=>m.kode);
        const result:NilaiKeyMapel = Object.create(null)
        
        for(const [kode, nilai] of Object.entries(data)){
            if(keyKode.includes(kode)){
                result[kode] = typeof nilai === "number"
                    ? nilai
                    : typeof nilai === "string" && nilai.trim() !== ""
                        ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                        : null
            }
        }
        
        if(Object.keys(result).length > 0){
            return result;
        }

        return;
    }
    static fromNilaiRaportAppToNilaiRaportSheet(data:Omit<NilaiRaportAppType,"dataTinggiBadan"|"dataBeratBadan"|"dataAbsensi"|"dataPrestasi">):NilaiRaportSheetType{
        const spreadNilai = data.dataNilai
            ? Object.fromEntries(Object.entries(data.dataNilai))
            : undefined
        // const spreadDeskripsiPengetahuan = data.dataDeskripsiSpreadSheet && Object.fromEntries(Object.entries(data.dataDeskripsiSpreadSheet));
        const TITIMANGSA_RAPORT = formatDateSheet(data.TITIMANGSA_RAPORT)
        return {
            idbaris: data.idbaris,
            idsiswa: data.idsiswa,
            namasiswa: data.namasiswa,
            rombel: data.rombel,
            nis: data.nis,
            nisn: data.nisn,
            tempatlahir: data.tempatlahir,
            tanggallahir: formatDateSheet(data.tanggallahir),
            semester: data.semester, 
            tapelshort: data.tapelshort,
            TITIMANGSA_RAPORT,

            ...spreadNilai,
            // ...spreadDeskripsiPengetahuan
        }
    }
    static arrayFromNilaiRaportAppToNilaiRaportSheet(data:NilaiRaportAppType[]):NilaiRaportSheetType[]{
        return data.map(this.fromNilaiRaportAppToNilaiRaportSheet);
    }

    static fromDataRekapRaportOlahNilaiViewToNilaiRaportAppType(raportSiap:DataRekapRaportOlahNilaiView[], raportSheet:DataRekapRaportOlahNilaiView[], dataSiswa:SiswaWithValidation[]):Omit<NilaiRaportAppType,"dataTinggiBadan"|"dataBeratBadan"|"dataAbsensi"|"dataPrestasi">[]{
        const semesterNumber = currentTapelProperties({variant:'getSemester'});
        const tapelshort = currentTapel({variant:'short'});

        return raportSiap.map(m=>{
            
            let idbaris:number = m.idbaris;
            let idsiswa = m.dataSiswa.data.id;
            let namasiswa = m.dataSiswa.data.pd_nama;
            let nis = m.dataSiswa.data.nis;
            let nisn = m.dataSiswa.data.nisn;
            let rombel = m.dataSiswa.data.nama_rombel;
            let tempatlahir = m.dataSiswa.data.pd_tl;
            let tanggallahir = m.dataSiswa.data.pd_tanggallahir;
            const refrenceUpdateSiswa = dataSiswa.find(s=>s.data.id === idsiswa);
            const refrenceUpdateSheet = raportSheet.find(s=>s.dataSiswa.data.id === idsiswa);
            if(refrenceUpdateSheet){
                idbaris = refrenceUpdateSheet.idbaris;
            }
            
            if(refrenceUpdateSiswa){
                namasiswa       = refrenceUpdateSiswa.data.pd_nama;
                nis             = refrenceUpdateSiswa.data.nis;
                nisn            = refrenceUpdateSiswa.data.nisn;
                rombel          = refrenceUpdateSiswa.data.nama_rombel;
                tempatlahir     = refrenceUpdateSiswa.data.pd_tl;
                tanggallahir    = refrenceUpdateSiswa.data.pd_tanggallahir;
            }
            
            /**
             * sebarkan datanilai
             */
            const sebaranMapeldataNilai: NilaiKeyMapel = Object.create(null);
            m.dataNilai.filter(s=>s.asMember).forEach(m=>{
                sebaranMapeldataNilai[m.mapel.kode] = (typeof m.nilai === 'number') ? Math.round(m.nilai) : m.nilai
            })
            const dataNilai:NilaiKeyMapel|undefined = Object.keys(sebaranMapeldataNilai).length === 0 ? undefined : sebaranMapeldataNilai;
            return {
                idbaris,
                semester: semesterNumber as number,
                tapelshort: Number(tapelshort),
                idsiswa,
                namasiswa,
                rombel,
                nis,
                nisn,
                tempatlahir,
                tanggallahir,
                dataNilai,
            }
        });
    }
    static fromDataRekapRaportOlahNilaiViewToNilaiRaportSheetType(raportSiap:DataRekapRaportOlahNilaiView[], raportSheet:DataRekapRaportOlahNilaiView[], dataSiswa:SiswaWithValidation[],settingRaport?:SettingRaportAppType):NilaiRaportSheetType[]{
        const semesterNumber = currentTapelProperties({variant:'getSemester'});
        const tapelshort = currentTapel({variant:'short'});
        const TITIMANGSA_RAPORT = settingRaport?.titimangsa_raport
        const data =  raportSiap.map(m=>{
            
            let idbaris:number = m.idbaris;
            let idsiswa = m.dataSiswa.data.id;
            let namasiswa = m.dataSiswa.data.pd_nama;
            let nis = m.dataSiswa.data.nis;
            let nisn = m.dataSiswa.data.nisn;
            let rombel = m.dataSiswa.data.nama_rombel;
            let tempatlahir = m.dataSiswa.data.pd_tl;
            let tanggallahir = m.dataSiswa.data.pd_tanggallahir;
            const refrenceUpdateSiswa = dataSiswa.find(s=>s.data.id === idsiswa);
            const refrenceUpdateSheet = raportSheet.find(s=>s.dataSiswa.data.id === idsiswa);
            if(refrenceUpdateSheet){
                idbaris = refrenceUpdateSheet.idbaris;
            }
            
            if(refrenceUpdateSiswa){
                namasiswa       = refrenceUpdateSiswa.data.pd_nama;
                nis             = refrenceUpdateSiswa.data.nis;
                nisn            = refrenceUpdateSiswa.data.nisn;
                rombel          = refrenceUpdateSiswa.data.nama_rombel;
                tempatlahir     = refrenceUpdateSiswa.data.pd_tl;
                tanggallahir    = refrenceUpdateSiswa.data.pd_tanggallahir;
            }
            
            /**
             * sebarkan datanilai
             */
            const sebaranMapeldataNilai: NilaiKeyMapel = Object.create(null);
            const sebaranDeskripsi:DeskripsiRaportAppType = Object.create(null);
            m.dataNilai.filter(s=>s.asMember).forEach(m=>{
                const keyKode = m.mapel.kode;
                const kk = m.mapel.kode
                sebaranMapeldataNilai[m.mapel.kode] = (typeof m.nilai === 'number') ? Math.round(m.nilai) : m.nilai;

            })
            const dataNilai:NilaiKeyMapel|undefined = Object.keys(sebaranMapeldataNilai).length === 0 ? undefined : sebaranMapeldataNilai;
            
            return {
                idbaris,
                semester: semesterNumber as number,
                tapelshort: Number(tapelshort),
                idsiswa,
                namasiswa,
                rombel,
                nis,
                nisn,
                tempatlahir,
                tanggallahir,
                dataNilai,
                TITIMANGSA_RAPORT,
                

            }
        });

        return data.map(this.fromNilaiRaportAppToNilaiRaportSheet)
    }
    static fromDataOlahNilaiPerbandignanToNilaiRaportSheetType(raportSiap:DataRekapRaportOlahNilaiView[], raportSheet:DataRekapRaportOlahNilaiView[], dataSiswa:SiswaWithValidation[]):NilaiRaportSheetType[]{
        const semesterNumber = currentTapelProperties({variant:'getSemester'});
        const tapelshort = currentTapel({variant:'short'});
        
        const data =  raportSiap.map(m=>{
            
            let idbaris:number = m.idbaris;
            let idsiswa = m.dataSiswa.data.id;
            let namasiswa = m.dataSiswa.data.pd_nama;
            let nis = m.dataSiswa.data.nis;
            let nisn = m.dataSiswa.data.nisn;
            let rombel = m.dataSiswa.data.nama_rombel;
            let tempatlahir = m.dataSiswa.data.pd_tl;
            let tanggallahir = m.dataSiswa.data.pd_tanggallahir;
            const refrenceUpdateSiswa = dataSiswa.find(s=>s.data.id === idsiswa);
            const refrenceUpdateSheet = raportSheet.find(s=>s.dataSiswa.data.id === idsiswa);
            if(refrenceUpdateSheet){
                idbaris = refrenceUpdateSheet.idbaris;
            }
            
            if(refrenceUpdateSiswa){
                namasiswa       = refrenceUpdateSiswa.data.pd_nama;
                nis             = refrenceUpdateSiswa.data.nis;
                nisn            = refrenceUpdateSiswa.data.nisn;
                rombel          = refrenceUpdateSiswa.data.nama_rombel;
                tempatlahir     = refrenceUpdateSiswa.data.pd_tl;
                tanggallahir    = refrenceUpdateSiswa.data.pd_tanggallahir;
            }
            
            /**
             * sebarkan datanilai
             */
            const sebaranMapeldataNilai: NilaiKeyMapel = Object.create(null);
            m.dataNilai.filter(s=>s.asMember).forEach(m=>{
                sebaranMapeldataNilai[m.mapel.kode] = (typeof m.nilai === 'number') ? Math.round(m.nilai) : m.nilai
            })
            const dataNilai:NilaiKeyMapel|undefined = Object.keys(sebaranMapeldataNilai).length === 0 ? undefined : sebaranMapeldataNilai;
            return {
                idbaris,
                semester: semesterNumber as number,
                tapelshort: Number(tapelshort),
                idsiswa,
                namasiswa,
                rombel,
                nis,
                nisn,
                tempatlahir,
                tanggallahir,
                dataNilai,
            }
        });

        return data.map(this.fromNilaiRaportAppToNilaiRaportSheet)
    }
}