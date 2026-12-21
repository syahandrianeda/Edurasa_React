import { upsertBankSoal } from "~/context-reduct/global-state/bank-soal/bank-soal-slice";
import { upsertAtp } from "~/context-reduct/global-state/kurikulum/atp-slice";
import { upsertCp } from "~/context-reduct/global-state/kurikulum/cp-slice";
import { upsertFaseA } from "~/context-reduct/global-state/kurikulum/tp-fase-a";
import { upsertFaseB } from "~/context-reduct/global-state/kurikulum/tp-fase-b";
import { upsertFaseC } from "~/context-reduct/global-state/kurikulum/tp-fase-c";
import { upsertJpMapel } from "~/context-reduct/global-state/mapel/mapel-rombel-slice";
import { upsertDataMapel } from "~/context-reduct/global-state/mapel/mapel-slice";
import { upsertAllSiswa, type DataSiswa } from "~/context-reduct/global-state/siswa-slice";
import { store } from "~/context-reduct/redux-provider";
import type { BankSoalSheetType } from "~/types/bank-soal/bank-soal-type";
import type { AtpKurikulumType } from "~/types/kurikulum/atp-kurikulum";
import type { ElemenCpType } from "~/types/kurikulum/elemen-cp";
import type { FaseKurikulumType } from "~/types/kurikulum/fase-kurikulum";
import type { jp_mapelSheet } from "~/types/mapel/jp_mapel";
import type { InterfaceMapelSheet } from "~/types/mapel/mapel";
import type { SiswaType } from "~/types/siswa";
import { namaTab } from "./nama-tab-environment";
import { upsertDataJadwalPelajaran } from "~/context-reduct/global-state/mapel/jadwal-pelajaran";
import type { jadwalMapelAccordTable } from "~/types/setting_jadwal/jadwal_mapel";
import { upsertSettingJadwalMapel } from "~/context-reduct/global-state/mapel/setting-jadwal-mapel-slice";
import type { settingJadwalSheet } from "~/types/setting_jadwal/setting_jadwal";
import { upsertDataJadwalPembiasaan } from "~/context-reduct/global-state/pembiasaan-kegiatan-sekolah/jadwal-pembiasaan";
import type { pembiasaanSheet } from "~/types/pembiasaan/pembiasaan";
import { upsertDataProta } from "~/context-reduct/global-state/prota/prota-slice";
import type { protaSheet } from "~/types/kurikulum/prota-orm";
import {  upsertKaldikArray } from "~/context-reduct/global-state/kaldik-slice";
import type { KaldikType } from "~/types/kaldik";
import { IndDbSiswaRepository } from "~/infrastructures/indexDb/db-datasiswa-repository";
import { upsertTaksonomiBloom } from "~/context-reduct/global-state/taksonomi/taksonomi-slice";
import type { TaksonomiSheetType } from "~/types/taksonomi/taksonomi-sheet";
import { getSessionRombel } from "~/infrastructures/session-storage/rombel-session";
import { upsertAbsensiRombel } from "~/context-reduct/global-state/absensi-slice";
import type { AbsensiSiswaSheetType } from "~/types/absensi-siswa";
import { upsertSiswaDapodik } from "~/context-reduct/global-state/sheet-dapodik-slice";
import type { SiswaDapodikAppToSheet } from "~/types/siswa-dapodik";
import { saveIsianSiswa } from "~/infrastructures/session-storage/isian-siswa";
import { getSessionApp } from "~/infrastructures/session-storage/app-session";
import type { UserPtk } from "~/types";
import { setTabunganRombel } from "~/context-reduct/global-state/tabungan/tabungan-slice";
import type { TabunganSheetType } from "~/types/tabungan/tabungan-sheet-type";
import {  upsertKeuanganUser } from "~/context-reduct/global-state/tabungan/keuangan-slice";
import type { KeuanganSheetType } from "~/types/tabungan/keuangan-sheet-type";
import { upsertKategoriAkses_keuangan } from "~/context-reduct/global-state/tabungan/kategori-keuangan-slice";
import type { KategoriKeuanganSheetType } from "~/types/tabungan/kategori-keuangan-type";
import { setFokusAksesRombelKeuangan } from "~/context-reduct/global-state/tabungan/ui-akses-keuangan-slice";
import DtoKategoriKeuangan from "~/dtos/dto-kategori-keuangan";
import type { SuratKeluarSheetType } from "~/types/surat/surat-keluar-sheet-type";
import { upsertSuratKeluar } from "~/context-reduct/global-state/surat/surat-keluar-slice";
import type { RiwayatAkunSheetType } from "~/types/tendik/riwayat-akun-sheet-type";
import { upsertRiwayatIdAkun } from "~/context-reduct/global-state/tendik/riwayat-id-akun-slice";
import type { SppdSheetType } from "~/types/surat/sppd-sheet-type";
import { upsertSppd } from "~/context-reduct/global-state/surat/sppd-slice";
import { upsertPangkatGolongan } from "~/context-reduct/global-state/tendik/pangkat-golongan-slice";
import type { PangkatGolonganSheetType } from "~/types/tendik/pangkat-golongan-sheet-type";
import { upsertSuratMasuk } from "~/context-reduct/global-state/surat/surat-masuk-slice";
import type { SuratMasukSheetType } from "~/types/surat/surat-masuk-sheet-type";
import { upsertRiwayatRombel } from "~/context-reduct/global-state/buku-induk/riwayat-rombel-slice";
import type { RiwayatRombelSheetType } from "~/types/buku-induk/riwayat-rombel";
import { upsertSerahTerimaDokumen } from "~/context-reduct/global-state/galleries/serah-terima-dokumen-slice";
import type { SerahTerimaDokumenSheetType } from "~/types/galleries/serah-terima-dokumen-sheet-type";
import { upsertTransaksiSerahTerimaDokumen } from "~/context-reduct/global-state/galleries/transaksi-serah-terima-dokumen-slice";
import type { TransaksiSerahTerimaDokumenSheetType } from "~/types/galleries/transaksi-serah-terima-dokumen";
import { upsertPaketSoal } from "~/context-reduct/global-state/bank-soal/paket-soal-slice";
import type { PaketSoalSheetType } from "~/types/paket-soal/paket-soal-sheet-type";
import { upsertPublikasiPaket } from "~/context-reduct/global-state/bank-soal/publikasi-paket-slice";
import type { PublikasiPaketSheetType } from "~/types/publikasi-paket-soal/publikasi-paket-sheet-type";
import { getNumberFromString } from "./get-number";
import { upsertResponTagihan } from "~/context-reduct/global-state/respon-siswa/response-tagihan-slice";
import type { NilaiSiswaSheetType } from "~/types/penilaian/nilai-siswa-sheet-type";
import { upsertRekapHarian } from "~/context-reduct/global-state/respon-siswa/calculate-harian-slice";
import type { AkhirSemesterRekapSheetType, HarianRekapSheetType, MidSemesterRekapSheetType, RemedialPengayaanRekapSheetType, UsRekapSheetType } from "~/types/penilaian/rekap_sementara_sheet_type";
import { upsertRekapMidSemester } from "~/context-reduct/global-state/respon-siswa/calculate-midSemester-slice";
import { upsertAkhirSemester } from "~/context-reduct/global-state/respon-siswa/calculate-akhirSemester-slice";
import { upsertUs } from "~/context-reduct/global-state/respon-siswa/calculate-Us-slice";
import { upsertRemedialPengayaan } from "~/context-reduct/global-state/respon-siswa/calculate-remedial-pengayaan-slice";
import { upsertKktp } from "~/context-reduct/global-state/kktp/kktp-slice";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import { upsertSettingRaport } from "~/context-reduct/global-state/raport/setting-raport-slice";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";
import { upsertSettingPredikat } from "~/context-reduct/global-state/raport/setting-predikat-slice";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import { namaTabSheetNilaiRaport, type NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import { upsertNilaiRaport } from "~/context-reduct/global-state/raport/nilai-raport-slice";
import { upsertBukuInduk } from "~/context-reduct/global-state/buku-induk/buku-induk-slilce";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import { upsertProfilLulusan } from "~/context-reduct/global-state/kokurikuler/profil-lulusan-slilce";
import type { ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import { upsertKokurikulerTema } from "~/context-reduct/global-state/kokurikuler/kokurikuler-tema-slice";
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type";
import { upsertKokurikulerKegiatan } from "~/context-reduct/global-state/kokurikuler/kokurikuler-kegiatan-slice";
import type { KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import { upsertKokurikulerData } from "~/context-reduct/global-state/kokurikuler/kokurikuler-data-slice";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import { upsertKelompokKokurikuler } from "~/context-reduct/global-state/kokurikuler/kokurikuler-kelompok_kokurikuler-sllice";
import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";
import { upsertRaportKokurikuler } from "~/context-reduct/global-state/kokurikuler/raport-kokurikuler-slice";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";
import { upsertAksesUpdateRaport } from "~/context-reduct/global-state/akses-update-raport/akses-update-raport-slice";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";


export default async function DispatchingResponseToStore(success:boolean, data:Record<string, any>[],detailResponse:Record<string,any>, rombelAktif?:string){
    // if(success){
        // ga boleh ada trial-nya, karena namanya bakal ngefek ke bawah
        const jenjang= getNumberFromString(rombelAktif ?? getSessionRombel());
        // const db = new IndexDbTabNameRepository(detailResponse.namaTab);
        
        if(detailResponse?.namaTab === namaTab('mapel')){
            store.dispatch(upsertDataMapel(data as unknown as InterfaceMapelSheet[]));
            // await db.saveBulkAgain(data as unknown as InterfaceMapelSheet[])
        };
        
        // boleh ada trialnya, tapi saat ini tidak ada trial karena fitur baru
        if(detailResponse?.namaTab === namaTab('bank_soal')){
            store.dispatch(upsertBankSoal(data as unknown as BankSoalSheetType[]))
            // await db.saveBulkAgain(data as unknown as BankSoalSheetType[])

        }
        // datasiswa ada trial-nya
        if(detailResponse?.namaTab === namaTab('datasiswa')){
            // const db = new IndexDbTabNameRepository(detailResponse.namaTab);
            store.dispatch(upsertAllSiswa({
                data : data as unknown as SiswaType[] ,
                loaded : true,
                source :'API',
                loading:true
    
            } as DataSiswa<SiswaType>));
            
            
            // if(detailResponse.source === 'API'){

            // }
            
            //simpan di session ini:
            
            const formatIsianSiswa = detailResponse?.objKosong
            saveIsianSiswa(formatIsianSiswa);
            const db = new IndDbSiswaRepository();
            await db.saveBulkAgain(data as unknown as SiswaType[]);
        }

        if(detailResponse?.namaTab === namaTab('dapodik')){
            store.dispatch(upsertSiswaDapodik(data as unknown as SiswaDapodikAppToSheet[]))
        }
    
        //taksonomi belum dibuatkan store-nya
        if(detailResponse?.namaTab === namaTab('taksonomi_bloom')){
            store.dispatch(upsertTaksonomiBloom(data as unknown as TaksonomiSheetType[]))
            // await db.saveBulkAgain(data as unknown as TaksonomiSheetType[]);

            
        }
        
        // ada trial-nya
        if(detailResponse?.namaTab === namaTab('faseA')){
            store.dispatch(upsertFaseA(data as unknown as FaseKurikulumType[]))
            // await db.saveBulkAgain(data as unknown as FaseKurikulumType[]);
            
        }
        
        // ada trial-nya;
        if(detailResponse?.namaTab === namaTab('faseB')){
            store.dispatch(upsertFaseB(data as unknown as FaseKurikulumType[]))
            // await db.saveBulkAgain(data as unknown as FaseKurikulumType[]);
        }
        
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('elemen_cp')){
            store.dispatch(upsertCp(data as unknown as ElemenCpType[]));
            // await db.saveBulkAgain(data as unknown as ElemenCpType[]);

        }
    
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('faseC')){
            store.dispatch(upsertFaseC(data as unknown as FaseKurikulumType[]))
            // await db.saveBulkAgain(data as unknown as FaseKurikulumType[])
        }
        
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('Atp')){
            store.dispatch(upsertAtp(data as unknown as AtpKurikulumType[]));
            // await db.saveBulkAgain(data as unknown as AtpKurikulumType[]);

        }
    
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('jp_mapel')){
            store.dispatch(upsertJpMapel(data as unknown as jp_mapelSheet[]));
            // await db.saveBulkAgain(data as unknown as jp_mapelSheet[])
        }
        
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('jadwal_mapel')){ 
            store.dispatch(upsertDataJadwalPelajaran(data as unknown as jadwalMapelAccordTable[]))
            // await db.saveBulkAgain(data as unknown as jadwalMapelAccordTable[])
        }
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('setting_jadwal')){
            store.dispatch(upsertSettingJadwalMapel(data as unknown as settingJadwalSheet[]))
            // await db.saveBulkAgain(data as unknown as settingJadwalSheet[]);
        }
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('kegiatan_nonkbm')){
            store.dispatch(upsertDataJadwalPembiasaan(data as unknown as pembiasaanSheet[]))
            // await db.saveBulkAgain(data as unknown as pembiasaanSheet[])
        }
        if(detailResponse?.namaTab === namaTab('setting_predikat')){
            store.dispatch(upsertSettingPredikat(data as unknown as SettingPredikatSheetType[]))
        }  
        // ada trial-nya:
        if(detailResponse?.namaTab === namaTab('prota')){
            store.dispatch(upsertDataProta(data as unknown as protaSheet[]))
            // await db.saveBulkAgain(data as unknown as protaSheet[])
        }
        
        if(detailResponse?.namaTab === namaTab('kalender')){
            store.dispatch(upsertKaldikArray(data as unknown as KaldikType[]));
            // store.dispatch(upsertKaldik(data as unknown as KaldikType[]))
            // await db.saveBulkAgain(data as unknown as KaldikType[])

            // const repo = new IndDbKaldikRepository();
                
            //     await repo.saveBulkAgain(
            //       data as unknown as KaldikSheetType[]
            //     );
        }

        if(detailResponse?.namaTab === namaTab('kelas_'+rombelAktif)){
            
                store.dispatch(upsertAbsensiRombel(
                    {
                        nama_rombel:rombelAktif ?? getSessionRombel(),
                        data: detailResponse?.findTab? data as AbsensiSiswaSheetType[]:[]
                    }
                ))
            
        }
        
        /** tabungan */
        if(detailResponse?.namaTab === `${namaTab('tabungan_')}${rombelAktif}`){
            
            store.dispatch(setTabunganRombel(
                {
                    nama_rombel:rombelAktif ?? getSessionRombel(),
                    data: detailResponse?.findTab? data as TabunganSheetType[]:[]
                }
            ))
            
        }
        /** keuangan */
        if(detailResponse?.namaTab === `${namaTab('keuangan_')}${getSessionApp<UserPtk>()?.id}`){
            
                store.dispatch(upsertKeuanganUser(
                    {
                        user_id:getSessionApp<UserPtk>()?.id ?? undefined,
                        data: detailResponse?.findTab? data as KeuanganSheetType[] :[]
                    }
                ))
            
        }

        if(detailResponse?.namaTab === namaTab('kategori_akses')){
                store.dispatch(upsertKategoriAkses_keuangan({
                    data: data as KategoriKeuanganSheetType[],
                    loaded:true,
                    name:'kategori_akses'

                }));
                /** simpan store kelas awal jika ada,  */
                if(data.length>0 && !getSessionApp<UserPtk>()){
                    const found = (data as KategoriKeuanganSheetType[]).find(s=>s.user_id === getSessionApp<UserPtk>()?.id);
                    if(found){
                        const dto = DtoKategoriKeuangan.fromSheet(found);
                        store.dispatch(setFokusAksesRombelKeuangan({
                            value:{
                                kategori:dto.kategori ,
                                rombel:dto.akses_kelas[0]
                            },
                            name:'fokusRombelKategoriKeuangan',
                            loaded:true
                        }))

                    }else{
                        if(getSessionApp<UserPtk>()?.jabatan === 'Guru Kelas'){
                            store.dispatch(setFokusAksesRombelKeuangan({
                                value:{
                                    kategori:'tabungan' ,
                                    rombel:getSessionRombel()
                                },
                                name:'fokusRombelKategoriKeuangan',
                                loaded:true
                        }))
                        }
                    }
                }
            
        }
        
        if(detailResponse?.namaTab === namaTab('surat_keluar')){
            
            store.dispatch(upsertSuratKeluar(data as unknown as SuratKeluarSheetType[]))
        }
        
        if(detailResponse?.namaTab === namaTab('sppd')){
            store.dispatch(upsertSppd(data as unknown as SppdSheetType[]))
        }

        if(detailResponse?.namaTab === namaTab('riwayat_id_akun')){
            store.dispatch(upsertRiwayatIdAkun(data as unknown as RiwayatAkunSheetType[]))
        }
        if(detailResponse?.namaTab === namaTab('pangkat_golongan')){
            store.dispatch(upsertPangkatGolongan(data as unknown as PangkatGolonganSheetType[]))
        }
        if(detailResponse?.namaTab === namaTab('surat_masuk')){
            store.dispatch(upsertSuratMasuk(data as unknown as SuratMasukSheetType[]))
        }

        if(detailResponse?.namaTab === namaTab('riwayat_rombel')){
            
            store.dispatch(upsertRiwayatRombel(data as unknown as RiwayatRombelSheetType[]))
        }
        if(detailResponse?.namaTab === namaTab('serah_terima_dokumen')){
            
            store.dispatch(upsertSerahTerimaDokumen(data as unknown as SerahTerimaDokumenSheetType[]))
        }
        if(detailResponse?.namaTab === namaTab('transaksi_serah_terima')){
            
            store.dispatch(upsertTransaksiSerahTerimaDokumen(data as unknown as TransaksiSerahTerimaDokumenSheetType[]))
        }
         
        if(detailResponse?.namaTab === namaTab('paket_soal')){
            
            store.dispatch(upsertPaketSoal(data as unknown as PaketSoalSheetType[]));
            // store.dispatch(
            //     setPaketSoal(prev=>{
            //         if(!prev) return;
            //         prev.data = [...prev.data, data]
            //     }
                    
            //     )
            // )
            
            // await db.saveBulkAgain(data as unknown as PaketSoalSheetType[])

        }
        if(detailResponse?.namaTab === namaTab('publikasi_paket')){
            store.dispatch(upsertPublikasiPaket(data as unknown as PublikasiPaketSheetType[]))
            // await db.saveBulkAgain(data as unknown as PublikasiPaketSheetType[]);
        }
        
         if(detailResponse?.namaTab === namaTab('respon_tagihan_'+jenjang)){
                console.log(detailResponse.namaTab, {objKosong: detailResponse.objKosong})
                store.dispatch(upsertResponTagihan(
                    {
                        jenjang: jenjang,
                        data: detailResponse?.findTab? data as NilaiSiswaSheetType[]:[],
                        objKosong: detailResponse.objKosong
                    }
                ))
            
        }

        if(detailResponse?.namaTab === namaTab('harian')){
            store.dispatch(upsertRekapHarian({
                jenjang,
                data: detailResponse?.findTab? data as HarianRekapSheetType[]: [],
                objekKosong:detailResponse?.objKosong
            }))
        }
        if(detailResponse?.namaTab === namaTab('mid_semester')){
            
            store.dispatch(upsertRekapMidSemester({
                jenjang,
                data: detailResponse?.findTab? data as MidSemesterRekapSheetType[]: [],
                objekKosong:detailResponse?.objKosong
            }))
        }
        if(detailResponse?.namaTab === namaTab('akhir_semester')){
            store.dispatch(upsertAkhirSemester({
                jenjang,
                data: detailResponse?.findTab? data as AkhirSemesterRekapSheetType[]: [],
                objekKosong:detailResponse?.objKosong
            }))
        }
        if(detailResponse?.namaTab === namaTab('us')){
            store.dispatch(upsertUs({
                jenjang,
                data: detailResponse?.findTab? data as UsRekapSheetType[]: [],
                objekKosong:detailResponse?.objKosong
            }))
        }
        if(detailResponse?.namaTab === namaTab('remedial_pengayaan')){
            store.dispatch(upsertRemedialPengayaan({
                jenjang,
                data: detailResponse?.findTab? data as RemedialPengayaanRekapSheetType[]: [],
                objekKosong:detailResponse?.objKosong
            }))
        }

        if(detailResponse?.namaTab === namaTab('setting_raport')){
            
            store.dispatch(
                upsertSettingRaport(
                    {
                        jenjang,
                        data: detailResponse?.findTab? data as SettingRaportSheetType[]: [],
                    }
                )
            )
        }
        if(detailResponse?.namaTab === namaTab(namaTabSheetNilaiRaport)){
            
            store.dispatch(
                upsertNilaiRaport(
                    {
                        jenjang,
                        data: detailResponse?.findTab? data as NilaiRaportSheetType[]: [],
                        objKosong: detailResponse?.findTab ?  detailResponse.objKosong: undefined
                    }
                )
            )
        }
        
        if(detailResponse?.namafile?.toLowerCase()?.includes('induk_')){
            const tapel = getNumberFromString(detailResponse?.namafile);
            
            store.dispatch(upsertBukuInduk({
                tapel,
                data: data as BukuIndukSheetType[],
                objekKosong:detailResponse?.objKosong
            }))
        }
        //indexDb
        if(detailResponse?.namaTab === namaTab('kkmkktp')){
            store.dispatch(
                upsertKktp(data as unknown as KktpSheetType[])
            )
        }

        if(detailResponse?.namaTab === namaTab('profil_lulusan')){
            store.dispatch(
                upsertProfilLulusan(data as unknown as ProfilLulusanSheetType[])
            )
        }
        if(detailResponse?.namaTab === namaTab('kokurikuler_tema')){
            store.dispatch(
                upsertKokurikulerTema(data as unknown as KokurikulerTemaSheetType[])
            )
        }
        if(detailResponse?.namaTab === namaTab('kokurikuler_kegiatan')){
            store.dispatch(
                upsertKokurikulerKegiatan(data as unknown as KokurikulerKegiatanSheetType[])
            )
        }
        if(detailResponse?.namaTab === namaTab('data_kokurikuler')){
            store.dispatch(
                upsertKokurikulerData(data as unknown as DataKokurikulerSheetType[])
            )
        }
        if(detailResponse?.namaTab === namaTab('kelompok_kokurikuler')){
            
            store.dispatch(
                upsertKelompokKokurikuler(data as unknown as KelompokKokurikulerSheetType[])
            )
        }
        if(detailResponse?.namaTab === namaTab('raport_kokurikuler')){
            
            store.dispatch(
                upsertRaportKokurikuler({
                    jenjang,
                    data: data as unknown as RaportKokurikulerSheetType[]
                })
            )
        }

        if(detailResponse?.namaTab === namaTab('akses_update_raport')){
            store.dispatch(
                upsertAksesUpdateRaport(data as AksesUpdateRaportSheetType[])
            )
        }
        
}
