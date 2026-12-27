import type { BukuIndukSheetType, IdentitasBukuIndukType, IdentitasTapelBukuIndukType, NilaiMapelIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { DataItemNilaiRaport, HalamanIsiRaportType, KelompokDataItemNilaiRaport } from "../types/halaman-raport/HalamanIsiRaportType";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";
import { getNumberFromString } from "~/lib/get-number";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import getFaseByRombel from "~/lib/get-fase-by-rombel";
import { formatDateTimeSheet, getParseDateYYYYMMMDD } from "~/lib/date-helper";
import type { SiswaType } from "~/types/siswa";
import { currentTapelProperties } from "~/lib/current-tapel";
import { MAPEL_CODES } from "~/domain/mapel/orm-mapel-refactored";
import NilaiMapelIndukBuilder, { type KoleksiMapelInduk } from "./builid-nilai-mapel-induk";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { DeskripsiRaportAppType, NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import HalamanIsiRapotBuilder from "../infrastructures/builder/HalamanIsiRaporBuilder";
import type { RaportKokurikuleAppType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";
import KompetensiFromDataDeskripsiHalamanIsiRaportBuilder from "./build-kompetensi-from-deskripsi";
import type { KoleksiKompetensiERaport } from "~/domain/e-raport/koleksi-tp-e-raport";
import type { ReactNode } from "react";
import type { KompetensiTerrendahIndukType, KompetensiTertitnggiIndukType, PredikatTertinggiKompetensiIndukType } from "~/types/buku-induk/PredikatTertinggiKompetensiIndukType";
import type { DeskripsiKdTerrendahType, DeskripsiKdTertinggiType } from "~/types/buku-induk/DeskripsiKdTertinggiTerrendahType";
import DtoNilaiDeskripsiRaport from "~/dtos/dto-nilai-deskripsi-raport";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import type { KktpRaport } from "~/domain/kktp/domain/kktp-raport";
import KktpRaportBuilder from "~/domain/kktp/domain/kktp-raport";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type";

export type SiswaAktifWithMutasiState = SiswaType & {
    isSiswaPindahan:boolean
}

export type PropertiKoleksiNilaiMapelInduk = KoleksiMapelInduk &
    Partial<KompetensiTertitnggiIndukType>   &
    Partial<KompetensiTerrendahIndukType >   &
    Partial<DeskripsiKdTerrendahType     >   &
    Partial<DeskripsiKdTertinggiType     >   & {
    nilai:number|null,
    deskripsi:ReactNode,
    maksmin?: DeskripsiRaportAppType,//{id_maks:number|null, deskripsi_maks:string, id_min:number|null, deskripsi_min:string}
    source:any

}
export type RekapNilaiMapelInduk = {
    siswa: SiswaType,
    data: PropertiKoleksiNilaiMapelInduk[],
    
}
export default class RaportToIndukKurmerBuilder{
    
    private readonly kurikulum:JenisKurikulumType =  'kurmer';
    private _dataUtama?:IdentitasTapelBukuIndukType =undefined
    private _siswaCurrentRombelAktif: SiswaAktifWithMutasiState[] = [];
    private _siswaMutasiCurrentRombel: SiswaType[] = [];
    private _siswaPindahan: SiswaType[] = [];
    private _koleksiMapelBukuInduk:KoleksiMapelInduk[]=[];
    private _dataIndukParamater: BukuIndukSheetType[]=[];
    private _dataRaport:HalamanIsiRaportType[]= [];
    private _kompetensiYangDiukur:KoleksiKompetensiERaport[]=[];
    private _dataPropertiKoleksiNilaiMapelInduk:RekapNilaiMapelInduk[]=[];
    private _jumlahKegiatanYangDilaksanakan:number = 0;
    private _kktpCurrentJenjang:KktpRaport[]=[]
    
    constructor(
        private readonly dataSiswa: SiswaType[],
        private readonly mapelRaport:jp_mapelApp[],
        private readonly dataAllInduk: BukuIndukSheetType[],
        // private readonly dataRaport: HalamanIsiRaportType[],
        private readonly dataRaportHalamanIsi: NilaiRaportAppType[],
        private readonly raportKokurikuler:RaportKokurikuleAppType[],
        private readonly rombel:string,
        private readonly firstYear:number, 
        private readonly lastYear: number,
        private readonly semester:number,
        private readonly kktp:KktpSheetType[],
        private readonly settingRaport?: SettingRaportAppType,
    ){}

    get dataRaport():HalamanIsiRaportType[]{
        return this._dataRaport;
    }
    get dataUtama():IdentitasTapelBukuIndukType|undefined{
        return this._dataUtama
    }

    get koleksiMapelBukuInduk():KoleksiMapelInduk[]{
        return this._koleksiMapelBukuInduk;
    }
    get dataIndukCurrentTapelSemester():BukuIndukSheetType[]{
        return this.dataAllInduk.filter(s=>s.rombel === this.rombel && s.semester === this.semester)
    }
    get savedStatus():boolean{
        return this._dataIndukParamater.every(s=>s.idbaris !== 0) ;//&& isEqualArrayObject( this.dataIndukCurrentTapelSemester, this._dataIndukParamater)

    }

    get dataParameterInduk(){
        return this._dataIndukParamater;
    }

    get dataKompetensiYangDiukur():KoleksiKompetensiERaport[]{
        return this._kompetensiYangDiukur;
    }
    buildDataRaport(){
        const jenjang = getNumberFromString(this.rombel)
        const currentSiswa = this.dataSiswa.filter(s=>s.jenjang === jenjang && s.aktif === 'aktif')
        const dataRaport = HalamanIsiRapotBuilder.build(this.dataRaportHalamanIsi,this.mapelRaport, currentSiswa, this.raportKokurikuler);
        this._dataRaport = dataRaport.filter(s=>s.dataSiswa.nama_rombel=== this.rombel)
        this._kompetensiYangDiukur =  KompetensiFromDataDeskripsiHalamanIsiRaportBuilder.build(this.dataRaportHalamanIsi)
        
    }

    get jumlahKegiatanYangDilaksanakan():number {
        return this._jumlahKegiatanYangDilaksanakan;
    }
    buildKokurikulerKegiatan(){
        const mapper = new Map<number,RaportKokurikuleAppType>(this.raportKokurikuler.flatMap(m=>m.json_data_nilai.map(n=>([n.kegiatan_id, m]))))
        this._jumlahKegiatanYangDilaksanakan = mapper.size
    }
    buildKktp():void{
        this._kktpCurrentJenjang = KktpRaportBuilder.build(this.mapelRaport, this.kktp);
        
    }
    build():this{
        this.buildKktp();
        this.buildDataRaport();
        this.buildDataUtama();
        this.buildSiswaMutasiCurrentSiswa();
        this.buildSiswaPindahan();
        this.buildMapelBukuInduk();
        this.buildKokurikulerKegiatan();
        this.buildDataIndukParameter();

        return this;
    }
    
    get jenjang():number{
        return getNumberFromString(this.rombel);
    }

    get fase():faseMerdekaType{
        return getFaseByRombel(this.rombel) as faseMerdekaType
    }

    get dataKepsek():{kepsek:string, kepsek_nip:string}{
        if(this.settingRaport){
            return {
                kepsek: this.settingRaport.kepsek_name,
                kepsek_nip: this.settingRaport.kepsek_nip,
            }
        }
        return {
            kepsek:'belum ditentukan',
            kepsek_nip: 'belum ditentukan'
        }
    }

    get dataWalikelas():{walikelas:string, walikelas_nip:string}{
        if(this.settingRaport){
            return {
                walikelas: this.settingRaport.walikelas_name,
                walikelas_nip: this.settingRaport.walikelas_nip,
            }
        }
        
        return {
            walikelas:'belum ditentukan',
            walikelas_nip: 'belum ditentukan'
        }
    }

    get titimangsaString():string{
        if(this.settingRaport){
            return formatDateTimeSheet(this.settingRaport.titimangsa_raport)
        }
        return ''
    }

    get titimangsaDate():Date|null{
        if(this.settingRaport){
            return this.settingRaport.titimangsa_raport || null
        }
        return null
    }

    get siswaPindahan():SiswaType[]{
        return this._siswaPindahan;
    }

    get siswaMutasi():SiswaType[]{
        return this._siswaMutasiCurrentRombel
    }

    get siswaAktif():SiswaAktifWithMutasiState[] {
        return this._siswaCurrentRombelAktif;
    }

    get dataPropertiKoleksiNilaiMapelInduk():RekapNilaiMapelInduk[]{
        return this._dataPropertiKoleksiNilaiMapelInduk
    }
    buildSiswaPindahan(){
        const tglMasukStart = new Date(this.firstYear, 6, 1);
        const tglMasukEnd = new Date(this.lastYear, 5, 30);
        const start = getParseDateYYYYMMMDD(tglMasukStart);
        const end = getParseDateYYYYMMMDD(tglMasukEnd);
        
        const siswaCurrentRombel =this.dataSiswa.filter(s=>s.aktif==='aktif' && s.nama_rombel === this.rombel);
            
        const siswaPindahan = [...siswaCurrentRombel].filter(s=> {
            
            const d = getParseDateYYYYMMMDD(new Date(s.masuk_tgl));
            const kodeAwalKelas = s.nis.substring(4,6);
            const jenjangNumb = Number(kodeAwalKelas)
            const numberAwalKelasNis =  isNaN(jenjangNumb)? 0 : jenjangNumb
        
            return start<=d && 
                        end >=d &&
                        numberAwalKelasNis > 1
        });
        const mapperSiswaPindahan = new Map<number, SiswaType>(siswaPindahan.map(n=>([n.id, n])));
        
        this._siswaPindahan = siswaPindahan;
        this._siswaCurrentRombelAktif = siswaCurrentRombel.map(m=>{
            const isSiswaPindahan = mapperSiswaPindahan.get(m.id) ? true : false
            return {
                ...m, 
                isSiswaPindahan
            }
        })
    }

    buildSiswaMutasiCurrentSiswa(){
        const tglMasukStart = new Date(this.firstYear, 6, 1);
        const tglMasukEnd = new Date(this.lastYear, 5, 30);
        const start = getParseDateYYYYMMMDD(tglMasukStart);
        const end = getParseDateYYYYMMMDD(tglMasukEnd);
            
        this._siswaMutasiCurrentRombel = this.dataSiswa.filter(s=> {
            
            const d = getParseDateYYYYMMMDD(new Date(s.keluar_tgl));
        
            return s.aktif !== 'aktif' && 
                        s.nama_rombel === this.rombel && 
                        start <=d && 
                        end  >= d;
        })
    }
    buildDataUtama():void{
        this._dataUtama =  {
            kurikulum: this.kurikulum,
            rombel:this.rombel,
            jenjang: getNumberFromString(this.rombel),
            semester: this.semester,
            ...this.dataKepsek,
            ...this.dataWalikelas
        }
    }
    
    buildDataIndukParameter():void{
        const currentSiswaAktifInDataRaport = this._siswaCurrentRombelAktif;
        const currentIndukRombel = this.dataIndukCurrentTapelSemester;
        const dataRaport = this.dataRaport;
        const mapperInduk = new Map<number, BukuIndukSheetType>(currentIndukRombel.map(m=>([m.tokensiswa, m])));
        const mapperRaport = new Map<number, HalamanIsiRaportType>(dataRaport.map(m=>([m.dataSiswa.id, m])));
        const maperKktp = new Map<string, number|null>(this._kktpCurrentJenjang.map(m=>([m.kodemapel, m.kkm])));
        const kktpInduk = Object.fromEntries(Array.from(maperKktp.entries()).map(([k,v])=>([k+'_kkm',v])))
        const dataUtama = this._dataUtama!
        

        this._dataIndukParamater = [...currentSiswaAktifInDataRaport].map(dataSiswa=>{
            const currentIndukSiswa = mapperInduk.get(dataSiswa.id);
            const raport = mapperRaport.get(dataSiswa.id)
            const nilaiMapelMapper = raport?.dataNilai;//.flatMap(m=>m.data.map(n=>n.nilaiRaportMapel));
            const nilaiMapel = NilaiMapelIndukBuilder.getNilaiMapelIndukFrom(nilaiMapelMapper)
            const beratBadan = raport?.dataBeratBadan;
            const deskripsiSource = raport?.dataDeskripsi ?? [];
            const deskripsiSO = DtoNilaiDeskripsiRaport.arrayToDeskripsiInduk(deskripsiSource)
            const deskripsi = deskripsiSO.length > 0 ? deskripsiSO?.reduce((a,b)=>({...a,...b})):undefined;
            const tinggiBadan = raport?.dataTinggiBadan
            const titimangsa = raport?.titimangsaa;
            const SARAN = raport?.saran
            const absen = raport?.kehadiran;
            
            return {
                idbaris         : currentIndukSiswa?.idbaris ?? 0,
                tokensiswa      : dataSiswa.id, 
                nama            : dataSiswa.pd_nama,
                agama           : dataSiswa.pd_agama,
                aktif           : dataSiswa.aktif,
                masuk_tgl       : dataSiswa.masuk_tgl ?? new Date(),
                keluar_tgl      : dataSiswa.keluar_tgl ?? null,
                kelas_terakhir  : dataSiswa.kelas_keluar ?? '',
                nis             : dataSiswa.nis, 
                nisn            : dataSiswa.nisn,
                gender          : dataSiswa.pd_jk,
                tempat_lahir    : dataSiswa.pd_tl,
                tanggal_lahir   : dataSiswa.pd_tanggallahir,
                awal_kelas      : dataSiswa.awal_kelas,
                ...dataUtama,
                
                ...nilaiMapel,
                ...kktpInduk,
                ...deskripsi,
                ...beratBadan,
                ...tinggiBadan,
                ...titimangsa,
                ...absen,
                SARAN,

            }
        });

        /** jika ada murid keluar, tambahkan ke buku induk */
        for(const siswaMutasi of this.siswaMutasi){
            const currentIndukSiswa = mapperInduk.get(siswaMutasi.id);
            const semesterkeluar = currentTapelProperties({variant:'getSemester', tgl: siswaMutasi.keluar_tgl}) as number;
            
            if(semesterkeluar != this.semester) continue;
            
            this._dataIndukParamater.push({
                idbaris         : currentIndukSiswa?.idbaris ?? 0,
                tokensiswa      : siswaMutasi.id, 
                nama            : siswaMutasi.pd_nama,
                agama           : siswaMutasi.pd_agama,
                aktif           : siswaMutasi.aktif,
                masuk_tgl       : siswaMutasi.masuk_tgl ?? new Date(),
                keluar_tgl      : siswaMutasi.keluar_tgl ?? null,
                kelas_terakhir  : siswaMutasi.kelas_keluar ?? '',
                nis             : siswaMutasi.nis, 
                nisn            : siswaMutasi.nisn,
                gender          : siswaMutasi.pd_jk,
                tempat_lahir    : siswaMutasi.pd_tl,
                tanggal_lahir   : siswaMutasi.pd_tanggallahir,
                awal_kelas      : siswaMutasi.awal_kelas,
                
                ...dataUtama
            })
        }
    }

    buildMapelBukuInduk(){
        const currentSiswaAktifInDataRaport = this._siswaCurrentRombelAktif;
        const mapelInduk = NilaiMapelIndukBuilder.getMapelBukuInduk(this.mapelRaport);
        const maperDataRaport = new Map<number, {maperMapel:Map<string, DataItemNilaiRaport>, maperDeskripsi:Map<string, DeskripsiRaportAppType>}>(this._dataRaport.map(s=>{
            const flattingNilai = s.dataNilai.flatMap(cm=>cm.data.map(n => [n.kode, n] as const));
            const flattingDeskripsi = s.dataDeskripsi?.map(m=>([m.kode, m] as const))
            const maperMapel = new Map<string, DataItemNilaiRaport>(flattingNilai);
            const maperDeskripsi = new Map<string, DeskripsiRaportAppType>(flattingDeskripsi);
            return [
                s.dataSiswa.id,
                {
                    maperMapel,
                    maperDeskripsi
                }
            ] as const
        }))
        
        this._koleksiMapelBukuInduk = mapelInduk;
        this._dataPropertiKoleksiNilaiMapelInduk = [...currentSiswaAktifInDataRaport].map(siswa=>{
            const source = maperDataRaport.get(siswa.id);
            const data: PropertiKoleksiNilaiMapelInduk[]= mapelInduk.map(mapel=>{
                const asMember = mapel.data.find(s=>s.data_students.map(n=>n.id).includes(siswa.id));//?.kode;
                
                const refrence = maperDataRaport.get(siswa.id)?.maperDeskripsi.get(asMember?.kode??'')
                const nilai = refrence?.nilai_raport ?? null;//.nilaiRaportMapel ?? null
                const deskripsi = refrence?.deskripsi ?? null;
                const keyKdMaks = `kdmaks_${asMember?.kode ?? ''}` as keyof KompetensiTertitnggiIndukType
                const kdTertinggi = {[keyKdMaks]:refrence?.id_max ?? null};
                const keyKdMin = `kdmin_${asMember?.kode ?? ''}` as keyof KompetensiTerrendahIndukType
                const kdTerrendah = {[keyKdMin]:refrence?.id_min ?? null};
                const keyDeskripsiMaks = `deskripsi_kdmaks_${asMember?.kode ?? ''}` as keyof DeskripsiKdTertinggiType;
                const DeskripsiTTertinggi = {[keyDeskripsiMaks]:refrence?.description_max ?? ''} as  unknown as DeskripsiKdTertinggiType;
                const keyDeskripsiMin = `deskripsi_kdmin_${asMember?.kode ?? ''}` as keyof DeskripsiKdTerrendahType
                const DeskripsiTerrendah = {[keyDeskripsiMin]:refrence?.description_min ?? ''} as unknown as DeskripsiKdTerrendahType;
                const maksmin = refrence;//{id_maks:refrence?.id_max || null, id_min:refrence?.id_min || null, deskripsi_maks: refrence?.description_max || '', deskripsi_min: refrence?.description_min || ''}
                return {
                    ...mapel,
                    nilai,
                    source,
                    deskripsi,
                    maksmin,
                    ...kdTertinggi,
                    ...kdTerrendah,
                    ...DeskripsiTTertinggi,
                    ...DeskripsiTerrendah,
                    // asMember
                }
            })
            return {
                siswa,
                data,
            }
        })
    }
    
    


}