import type { BukuIndukSliceType, DataBukuIndukSliceType } from "~/context-reduct/global-state/buku-induk/buku-induk-slilce";
import type { MapelTypeSlice } from "~/context-reduct/global-state/mapel/mapel-slice";
import type { RiwayatTapelControlerType } from "~/controllers/raport/toolbar/riwayat-raport/kontrol-riwayat-raport";
import type { EkskrakurikurikulerDataType, NilaiEkskulSiswa } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type";
import { MAPEL_CODES } from "~/domain/mapel/orm-mapel-refactored";
import DtoNilaiRaport from "~/dtos/dto-nilai-raport-sheet";
import { formatTanggalIndonesia, getParseDateYYYYMMMDD } from "~/lib/date-helper";
import { getLetters } from "~/lib/get-letters";
import { getNumberFromString } from "~/lib/get-number";
import { getRiwayatSemesterWithJenjang, type RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { InterfaceMapelSheet } from "~/types/mapel/mapel";
import type { DataDeskripsiRaportSheetType, DeskripsiRaportAppType, NilaiKeyMapel, NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import type { SiswaType } from "~/types/siswa";
import KompetensiFromDataDeskripsiHalamanIsiRaportBuilder from "../raport-to-induk/build-kompetensi-from-deskripsi";


export type NilaiRaportAppBukuIndukType = NilaiRaportAppType & {
    dataNilaiKeterampilan: NilaiKeyMapel
    deskripsiKeterampilan:DataDeskripsiRaportSheetType
}
export type InfoPelacakanRiwayatInduk = {
    isPindahan:boolean,
    masuk_tanggal: Date
}
export type DataRiwayatRombelFromInduk = RiwayatJenjangPerSemester & {
    rombel:string,
    aktif:string,
    kurikulum:JenisKurikulumType|null
    info: InfoPelacakanRiwayatInduk|null,
    dataNilai?:NilaiRaportAppType
    walikelas:string,
    walikelas_nip:string,
    kepsek:string,
    kepsek_nip:string
}

export type DataPerbandinganRiwayatTapelType = SiswaType & {
    dataRiwayat: DataRiwayatRombelFromInduk,
    keterangan: string[]
}
export default class PerbandinganDataRiwayatBuilder{
    private mapperTapelSemesterDataPerbandingan:Map<number, {
            semester:Map<number, DataPerbandinganRiwayatTapelType[]>
            indukTapel:BukuIndukSheetType[]
        }> = new Map<number, {
            semester:Map<number, DataPerbandinganRiwayatTapelType[]>
            indukTapel:BukuIndukSheetType[]
        }>();

    constructor(
        public readonly allSiswa:SiswaType[],
        public readonly allDataInduk: DataBukuIndukSliceType[],
        public readonly rombel:string,
        public readonly fokusTapel?:RiwayatJenjangPerSemester,
        public readonly mapelAplikasi?: InterfaceMapelSheet[]
    ){};

    get riwayatTapelSemester():RiwayatJenjangPerSemester[]{
        
            const jenjang = getNumberFromString(this.rombel)
            return getRiwayatSemesterWithJenjang(jenjang, new Date());
    }

    get currentSiswaRombel():SiswaType[]{
        return this.allSiswa.filter(s=>s.aktif==='aktif' && s.nama_rombel === this.rombel);
    }
    get collectionsTokenCurrentSiswa():number[]{
        return this.currentSiswaRombel.map(m=>m.id)
    }
   
    get currentIndukSiswaInFokusTapel():BukuIndukSheetType[]{
        if(!this.fokusTapel) return []
        const found = this.allDataInduk.find(s=>s.tapel === this.fokusTapel?.tapel)
        if(found){
            return found.data.filter(s=>this.collectionsTokenCurrentSiswa.includes(s.tokensiswa) && s.semester === this.fokusTapel?.semester)
        }
        return []
    }
    kelasSeharusnya(siswa:SiswaType, tapel:number, jenjangSaatTapel:string):number{
        const kodeAwalKelas = siswa.nis.substring(4,6);
        const jenjangNumb = Number(kodeAwalKelas)
        const prefix = Boolean(siswa.nis)
                ? siswa.nis.substring(0, 4)
                : "0";
        const numberTapelSiswa = Number(prefix);
        const selisih = tapel-numberTapelSiswa;
        const kenaikan = selisih/101;
        const jenjang = jenjangNumb+kenaikan;
        return jenjang
    }
    isSiswaTinggalKelas(siswa:SiswaType, tapel:number, jenjangSaatTapel:string):boolean{
        const jenjang =this.kelasSeharusnya(siswa, tapel, jenjangSaatTapel)
        const jenjangSiswa = getNumberFromString(jenjangSaatTapel);
        
        return jenjang !== jenjangSiswa
    }
    isSiswaPindahanByNis(siswa:SiswaType):boolean{
        const kodeAwalKelas = siswa.nis.substring(4,6);
            const jenjangNumb = Number(kodeAwalKelas)
            const numberAwalKelasNis =  isNaN(jenjangNumb)? 0 : jenjangNumb
            return numberAwalKelasNis > 1
        
    }
    isSiswaPindahan(siswa:SiswaType, shortTapel:number, semester:number):InfoPelacakanRiwayatInduk|null{
        const firstTapelString = String(shortTapel).slice(0,2).padStart(4, '20');
        const lastTapelString = String(shortTapel).slice(0,2).padStart(4, '20');
        const firstYear = Number(firstTapelString);
        const lastYear  = Number(lastTapelString);
        const startMonthIndex = semester === 1 ? 6: 0;
        const endMonthIndex = semester === 1 ? 11 : 5;
        const startDate = 1;
        const endDate = semester === 1 ? 31: 30;
        const numberSiswwaCheckIn = getParseDateYYYYMMMDD(siswa.masuk_tgl);
        const numberFirstYearStart = getParseDateYYYYMMMDD(new Date(firstYear, startMonthIndex, startDate));
        const numberFirstyearEnd = getParseDateYYYYMMMDD(new Date(firstYear, endMonthIndex, endDate));
        const numberLastYearStart = getParseDateYYYYMMMDD(new Date(lastYear, startMonthIndex, startDate));
        const numberLastyearEnd = getParseDateYYYYMMMDD(new Date(firstYear, endMonthIndex, endDate));
        const isPindahan:boolean = semester === 1 ? (
            numberFirstYearStart <= numberSiswwaCheckIn && numberFirstyearEnd >= numberSiswwaCheckIn
        ): (
            numberLastYearStart <= numberSiswwaCheckIn && numberLastyearEnd >= numberSiswwaCheckIn
        )
        if(isPindahan){
            return {
                isPindahan,
                masuk_tanggal: siswa.masuk_tgl
            }
        }
        return null
    }
    buildResume(){
        const currentTapelSummary = Object.create(null);

        // const jumlahSiswaAktif
    }
    build():this{

        /** siswa saat ini yang exist di tapel-tapel berikutnya */
        const mapperCurrentExistInPerbandingan = new Map<number, {
            semester:Map<number, DataPerbandinganRiwayatTapelType[]>
            indukTapel:BukuIndukSheetType[]
        }>();
        const siswaMapper = new Map<number, SiswaType>(this.currentSiswaRombel.map(m=>([m.id, m])));
        const allSiswaMapper = new Map<number, SiswaType>(this.allSiswa.map(m=>([m.id, m])));


        for(const induk of this.allDataInduk){
            
            const {data, objekKosong, tapel} = induk;
            const koleksiTokenInduk = data.map(m=>m.tokensiswa)
            const currentExist = getOrCreateMap(mapperCurrentExistInPerbandingan, tapel, ()=>(
                {
                    indukTapel: data,
                    semester: new Map<number, DataPerbandinganRiwayatTapelType[]>()
                }
            ));
            const siswaNonIndukButCurrentExist = this.currentSiswaRombel.filter(s=>!koleksiTokenInduk.includes(s.id))
            const koleksiSemester = this.riwayatTapelSemester.filter(s=>s.tapel === tapel);
            for(const siswaInduk of data){
                const currentSemester = getOrCreateMap(currentExist.semester, siswaInduk.semester, ()=>([]));

                const realDataSiswa = siswaMapper.get(siswaInduk.tokensiswa);
                if(realDataSiswa){
                    const isTinggalKelas = this.isSiswaTinggalKelas(realDataSiswa,tapel, siswaInduk.rombel)
                    const info = this.isSiswaPindahan(realDataSiswa, tapel, siswaInduk.semester);
                    const isPindahanNis = this.isSiswaPindahanByNis(realDataSiswa);
                    const keterangan:string [] = isPindahanNis ? ['Siswa Pindahan,  di kelas '+ realDataSiswa.awal_kelas+' mulai tanggal ' + formatTanggalIndonesia(realDataSiswa.masuk_tgl)]: [];
                     if((isTinggalKelas || realDataSiswa.nama_rombel === siswaInduk.rombel)){
                        keterangan.push('Pernah Tinggal Kelas')
                    }
                    const dataNilai = this.dtoToNilaiRaportFromInduk(siswaInduk, tapel, realDataSiswa)
                    const dataRiwayat:DataRiwayatRombelFromInduk = {
                        tapel,
                        semester: siswaInduk.semester as 1 | 2,
                        jenjang: siswaInduk.jenjang ?? getNumberFromString(siswaInduk.rombel),
                        rombel: siswaInduk.rombel,
                        kurikulum: siswaInduk.kurikulum,
                        aktif:siswaInduk.aktif,
                        info,
                        dataNilai,
                        walikelas: siswaInduk.walikelas,
                        walikelas_nip: siswaInduk.walikelas_nip,
                        kepsek: siswaInduk.kepsek,
                        kepsek_nip: siswaInduk.kepsek_nip,

                        
                    }
                    currentSemester.push({
                        ...realDataSiswa,
                        dataRiwayat,
                        keterangan
                    });
                   
                }else{
                    for(const rs of koleksiSemester){
                        if(getNumberFromString(siswaInduk.rombel) === rs.jenjang && siswaInduk.semester === rs.semester && getLetters(siswaInduk.rombel)===getLetters(this.rombel)){
                            const realDataSiswa = allSiswaMapper.get(siswaInduk.tokensiswa)!
                            const isTinggalKelas = this.isSiswaTinggalKelas(realDataSiswa,tapel, siswaInduk.rombel)
                            const info = this.isSiswaPindahan(realDataSiswa, tapel, siswaInduk.semester);
                            const isPindahanNis = this.isSiswaPindahanByNis(realDataSiswa);
                            const keterangan:string [] = isPindahanNis ? ['Siswa Mutasi/Keluar,  di kelas '+ realDataSiswa.kelas_keluar+' mulai tanggal ' + formatTanggalIndonesia(realDataSiswa.keluar_tgl)]: [];
                            if((isTinggalKelas || siswaInduk.rombel !== this.rombel)&& realDataSiswa.aktif === 'aktif' ){
                               keterangan.push('Pernah Tinggal Kelas')
                            }
                            if(realDataSiswa.aktif !=='aktif'){
                                keterangan.push('Siswa telah keluar dengan status '+ realDataSiswa.aktif)
                            }
                            const dataNilai = this.dtoToNilaiRaportFromInduk(siswaInduk, tapel, realDataSiswa)
                            const dataRiwayat:DataRiwayatRombelFromInduk = {
                                tapel,
                                semester: siswaInduk.semester as 1 | 2,
                                jenjang: siswaInduk.jenjang ?? getNumberFromString(siswaInduk.rombel),
                                rombel: siswaInduk.rombel,
                                kurikulum: siswaInduk.kurikulum,
                                aktif: realDataSiswa.aktif,
                                info,
                                dataNilai,
                                walikelas: siswaInduk.walikelas,
                                walikelas_nip: siswaInduk.walikelas_nip,
                                kepsek: siswaInduk.kepsek,
                                kepsek_nip: siswaInduk.kepsek_nip,
                                

                                
                            }
                            currentSemester.push({
                                ...realDataSiswa,
                                dataRiwayat,
                                keterangan
                            });
                        }
                    }
                    
                }
                
                currentSemester.sort((a, b) => {
                        const namaA = a.pd_nama?.trim() ?? "";
                        const namaB = b.pd_nama?.trim() ?? "";

                        // taruh nama kosong di bawah
                        if (!namaA && !namaB) return 0;
                        if (!namaA) return 1;
                        if (!namaB) return -1;

                        return namaA.localeCompare(namaB, "id", { sensitivity: "base" });
                        });

            }

            
            for(const siswaNoinduk of siswaNonIndukButCurrentExist){
                for(const semester of koleksiSemester){
                    const currentSemester = getOrCreateMap(currentExist.semester, semester.semester, ()=>([]));

                    const isTinggalKelas = this.isSiswaTinggalKelas(siswaNoinduk,tapel, siswaNoinduk.nama_rombel)
                    const info = this.isSiswaPindahan(siswaNoinduk, tapel, semester.semester);
                    const isPindahanNis = this.isSiswaPindahanByNis(siswaNoinduk);
                    const keterangan:string [] = isPindahanNis ? ['Siswa Pindahan,  di kelas '+ siswaNoinduk.awal_kelas+' mulai tanggal ' + formatTanggalIndonesia(siswaNoinduk.masuk_tgl)]: [];
                    if(getNumberFromString(siswaNoinduk.awal_kelas)!==1){
                        keterangan.push('masih di sekolah asal '+ siswaNoinduk.dapo_sekolahasal)
                        }
                    
                    const dataRiwayat:DataRiwayatRombelFromInduk = {
                        tapel,
                        semester: semester.semester as 1 | 2,
                        jenjang: semester.jenjang ?? getNumberFromString(siswaNoinduk.nama_rombel),
                        rombel: '',
                        kurikulum: null,
                        aktif:'',
                        info:null,
                        
                        walikelas: '',
                        walikelas_nip: '',
                        kepsek: '',
                        kepsek_nip: '',
                        // dataNilai
                        // info: {isPindahan:true,
                        //     masuk_tanggal:siswaNoinduk.masuk_tgl
                        //     }
                        

                        
                    }
                    currentSemester.push({
                        ...siswaNoinduk,
                        dataRiwayat,
                        keterangan
                    });


                }
            }

        }
        
        this.mapperTapelSemesterDataPerbandingan = mapperCurrentExistInPerbandingan
        return this;

    }

    getDataperbandingan():DataPerbandinganRiwayatTapelType[]{
        const tapel:number = this.fokusTapel?.tapel ?? 0
        const  semester:number = this.fokusTapel?.semester ?? 0;
        
        return this.mapperTapelSemesterDataPerbandingan.get(tapel)?.semester.get(semester) ?? []
        
    }
    dataKompetensiRaport(){
        const mapelApp = this.getDataperbandingan();
        const nilaiRaport = mapelApp
            .map(m => m.dataRiwayat.dataNilai)
            .filter((nilai): nilai is NilaiRaportAppType => nilai != null)
        const kompetensi = KompetensiFromDataDeskripsiHalamanIsiRaportBuilder.build(nilaiRaport);
        
        return kompetensi;
    }
    dtoToNilaiRaportFromInduk(data:BukuIndukSheetType, tapelShort:number, sourceSiswa:SiswaType):NilaiRaportAppType{
        const dataNilai = this.buildNilaiKeyMapelInduk(data)
        const dataNilaiKeterampilan = this.buildNilaiKeyMapelKeterampilanInduk(data);
        const dataDeskripsi = this.buildDeskripsiRaportAppTypePengetahuan(data);
        const dataDeskripsiKeterampilan = this.buildDeskripsiRaportAppTypeKeterampilan(data);
        const dataEkskul= this. buildNilaiEkskul(data);
        return {
            idbaris                          : data.idbaris,
            idsiswa                          : data.tokensiswa,
            namasiswa                        : sourceSiswa.pd_nama,
            rombel                           : data.rombel,
            nis                              : sourceSiswa.nis,
            nisn                             : sourceSiswa.nisn,
            tempatlahir                      : sourceSiswa.pd_tl,
            tanggallahir                     : sourceSiswa.pd_tanggallahir,
            semester                         : data.semester,
            tapelshort                       : tapelShort,
            TITIMANGSA_RAPORT                : data.TITIMANGSA_RAPORT,
            SARAN                            : data.SARAN,
            dataNilai                        , //NilaiKeyMapel,
            dataNilaiKeterampilan,
            dataDeskripsiSpreadSheet        : undefined, //Partial<DataDeskripsiRaportSheetType>,
            dataDeskripsi                   ,//: [],//DeskripsiRaportAppType[]
            dataDeskripsiKeterampilan       ,//: [],//DeskripsiRaportAppType[]
            dataEkskul                      ,//: undefined,// EkskrakurikurikulerDataType
            dataKesehatan                   : undefined,//KesehatanRaportInterface,
            dataTinggiBadan                 : {TINGGIBADAN_SEMESTER_1:null, TINGGIBADAN_SEMESTER_2:null},
            dataBeratBadan                  : {BERATBADAN_SEMESTER_1:null, BERATBADAN_SEMESTER_2:null}, //BeratBadanIndukType,
            dataAbsensi                     : {Sakit:null, Ijin:null, Alpa:null},//RekapAbsensiBukuIndukType
            dataPrestasi                    : [], //PrestasiRaportInterface[]
        }
    }
    buildNilaiKeyMapelInduk(data:BukuIndukSheetType):NilaiKeyMapel|undefined{
        const keyKode = this.mapelAplikasi?.map(m=>m.kode);
        keyKode?.push('PA');
        const result:NilaiKeyMapel = Object.create(null)

        for(const [kode, nilai] of Object.entries(data)){
            if(keyKode?.includes(kode)){
                if(MAPEL_CODES.AGAMA_ALL.includes(kode)){
                    result[kode] = typeof nilai === "number"
                        ? nilai
                        : typeof nilai === "string" && nilai.trim() !== ""
                            ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                            : null;
                    result.PA = typeof nilai === "number"
                        ? nilai
                        : typeof nilai === "string" && nilai.trim() !== ""
                            ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                            : null
                }else{
                    result[kode] = typeof nilai === "number"
                        ? nilai
                        : typeof nilai === "string" && nilai.trim() !== ""
                            ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                            : null

                }
            }


        }
        
        if(Object.keys(result).length > 0){
            return result;
        }

        return;
    }
    buildNilaiKeyMapelKeterampilanInduk(data:BukuIndukSheetType):NilaiKeyMapel|undefined{
        const keyKode = this.mapelAplikasi?.map(m=>`${m.kode}_K`);
        keyKode?.push('PA_K')
        const result:NilaiKeyMapel = Object.create(null)
        
        for(const [kode, nilai] of Object.entries(data)){
            if(keyKode?.includes(kode)){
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

    buildDeskripsiRaportAppTypePengetahuan(data:BukuIndukSheetType):DeskripsiRaportAppType[]{
        const result:DeskripsiRaportAppType[]=[];
        
        const toNumber = (nilai:unknown):number|null => typeof nilai === "number"
            ? nilai
            : typeof nilai === "string" && nilai.trim() !== ""
                ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                : null;
        const toString = (nilai:unknown):string => typeof nilai === "string" ? nilai : "";

        for(const mapel of this.mapelAplikasi ?? []){
            result.push({
                kode: mapel.kode,
                nama_mapel: mapel.nama,
                nilai_raport: toNumber(data[mapel.kode as keyof BukuIndukSheetType]),
                id_max: toNumber(data[`kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]),
                id_min: toNumber(data[`kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                predikat_max: toString(data[`predikat_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]),
                predikat_min: toString(data[`predikat_kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                description_max: toString(
                    data[`deskripsii_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]
                    ?? data[`deskripsi_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]
                ),
                description_min: toString(data[`deskripsi_kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                predikat_mapel: toString(data[`${mapel.kode}_predikat` as keyof BukuIndukSheetType]),
                deskripsi: toString(data[`${mapel.kode}_deskripsi` as keyof BukuIndukSheetType])
            });
        }

        return result;
    }
    buildDeskripsiRaportAppTypeKeterampilan(data:BukuIndukSheetType):NonNullable<NilaiRaportAppType['dataDeskripsiKeterampilan']>{
        const result:NonNullable<NilaiRaportAppType['dataDeskripsiKeterampilan']>=[];

        const toNumber = (nilai:unknown):number|null => typeof nilai === "number"
            ? nilai
            : typeof nilai === "string" && nilai.trim() !== ""
                ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                : null;
        const toString = (nilai:unknown):string => typeof nilai === "string" ? nilai : "";

        for(const mapel of this.mapelAplikasi ?? []){
            result.push({
                kode: mapel.kode,
                nama_mapel: mapel.nama,
                // nilai_raport: toNumber(data[mapel.kode as keyof BukuIndukSheetType]),
                // id_max: toNumber(data[`kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]),
                // id_min: toNumber(data[`kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                // predikat_max: toString(data[`predikat_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]),
                // predikat_min: toString(data[`predikat_kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                // description_max: toString(
                //     data[`deskripsii_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]
                //     ?? data[`deskripsi_kdmaks_${mapel.kode}` as keyof BukuIndukSheetType]
                // ),
                // description_min: toString(data[`deskripsi_kdmin_${mapel.kode}` as keyof BukuIndukSheetType]),
                predikat_mapel: toString(data[`${mapel.kode}_K_predikat` as keyof BukuIndukSheetType]),
                deskripsi: toString(data[`${mapel.kode}_K_deskripsi` as keyof BukuIndukSheetType])
            });
        }

        return result;
    }
    buildNilaiEkskul(data:BukuIndukSheetType):EkskrakurikurikulerDataType{
         const mapperEkskul = new Map<number, string[]>();
        for(const [key, value] of Object.entries(data)){
            if(key.includes('EKSKUL_')){
                const no = getNumberFromString(key);
                const currentKey = getOrCreateMap(mapperEkskul, no, ()=>([]));
                currentKey.push(key);
            }
        }
        const nilaiEkskul: NilaiEkskulSiswa[] = [];
        [...mapperEkskul.keys()].forEach(no=>{
            const keyName = `EKSKUL_${no}_NAMA`;
            const keyNilai = `EKSKUL_${no}_NILAI`;
            const keyKeterangan = `EKSKUL_${no}_KETERANGAN`;
            const detectNotNulull = (data as unknown as Record<string, string>)[keyName] ?? null;
            if(detectNotNulull){
                const ob =  {
                    ekskul_name: (data as unknown as Record<string, string>)[keyName] ?? null,
                    ekskul_nilai: (data as unknown as Record<string, string>)[keyNilai] ?? null,
                    ekskul_deskripsi: (data as unknown as Record<string, string>)[keyKeterangan]?? null,
                }
                nilaiEkskul.push(ob);

            }
        })
        const countEkskul = nilaiEkskul.filter(s=>Boolean(s.ekskul_name)).length;
        return {
            idbaris: data.idbaris,
            idsiswa:data.tokensiswa,
            nisn: data.nisn,
            namasiswa: data.nama,
            nilaiEkskul,
            countEkskul
        }
    }


    
}