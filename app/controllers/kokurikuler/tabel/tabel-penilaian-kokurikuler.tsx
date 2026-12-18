import { memo, useCallback } from "react";
import type { Updater } from "use-immer";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { Label } from "~/components/ui/label";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import generateDeskripsiKokurikuler from "~/domain/kokurikuller/generate-deskripsi-kokurikuler";
import type { DataKegiatanPadaJenisKegiatan } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { cn } from "~/lib/utils";
import type { DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";

type Props = {
    dataNilai:DataPenilaianKokurikulerType[],
    setDataNilai:Updater<DataPenilaianKokurikulerType[]>

    koleksiKegiatan:DataKegiatanPadaJenisKegiatan[]
    selectedKegiatan:DataKegiatanPadaJenisKegiatan|null,
    isSubmiting:boolean
}
type HandleChangeValue = (value:string, siswaId:number, kegiatanId:number, profilLulusanId:number)=>void;
type SiswaPenilaianRowProps = {
    nilaiKoku:DataPenilaianKokurikulerType
    nomor:number
    selectedKegiatanId:number|undefined
    handleChangeValue:HandleChangeValue,
    isSubmiting:boolean,
}

const SiswaPenilaianRow = memo(function SiswaPenilaianRow({
    nilaiKoku,
    nomor,
    selectedKegiatanId,
    handleChangeValue,
    isSubmiting
}:SiswaPenilaianRowProps) {
    return (
        <TRowEdura>
            <TdEdura className="text-center">{nomor+1}</TdEdura>
            <TdEdura className="text-center">{nilaiKoku.siswa.nisn}</TdEdura>
            <TdEdura className="text-start">{nilaiKoku.siswa.pd_nama}</TdEdura>
            <TdEdura className="text-start text-wrap text-[9px] whitespace-pre-wrap">{nilaiKoku.deskripsi_raport_kokurikuler}</TdEdura>
            {
                nilaiKoku.dataNilai.length === 0 && <TdEdura/>
            }
            {
                nilaiKoku.dataNilai.map((keg, iKeg)=>
                    keg.idbaris_kegiatan === selectedKegiatanId && (
                        keg.capaian_profil_lulusan.map((cap, iCap)=>
                            <TdEdura key={iKeg+"_"+nilaiKoku.idbaris+"_"+iCap}>
                                <RadioGroup
                                    value={cap.predikat || null}
                                    onValueChange={value=>handleChangeValue(value, nilaiKoku.siswa.id, keg.idbaris_kegiatan, cap.profil_lulusan_id)}
                                    className="space-y-0 gap-0"
                                    disabled={isSubmiting}
                                >
                                    <div className="flex">
                                        <Label className="text-[10px] text-rose-600">
                                            <RadioGroupItem value="" className="size-3 border-rose-600"/> hapus
                                        </Label>
                                    </div>
                                    <div className="flex">
                                        <Label className={cn("text-[10px] w-full rounded-2xl",cap.predikat === "Berkembang"?"bg-green-300":"")}>
                                            <RadioGroupItem value="Berkembang" className="size-3 border-sky-600"/> Berkembang
                                        </Label>
                                    </div>
                                    <div className="flex">
                                        <Label className={cn("text-[10px] w-full rounded-2xl",cap.predikat === "Cakap"?"bg-green-300":"")}>
                                            <RadioGroupItem value="Cakap" className="size-3 border-sky-600"/> Cakap
                                        </Label>
                                    </div>
                                    <div className="flex">
                                        <Label className={cn("text-[10px] w-full rounded-2xl",cap.predikat === "Mahir"?"bg-green-300":"")}>
                                            <RadioGroupItem value="Mahir" className="size-3 border-sky-600"/> Mahir
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </TdEdura>
                        )
                    )
                )
            }
        </TRowEdura>
    );
});

export default function TabelPenilaianKokurikuler({dataNilai, setDataNilai, selectedKegiatan, koleksiKegiatan, isSubmiting}:Props){
    const handleChangeValue = useCallback<HandleChangeValue>((value, siswaId, kegiatanId, profilLulusanId)=>{
        if (value !== "" && value !== "Berkembang" && value !== "Cakap" && value !== "Mahir") {
            throw new Error(`Predikat capaian tidak valid: ${value}`);
        }

        const predikat = value === "" ? null : value;
        setDataNilai(draft=>{
            const siswa = draft.find(nilai=>nilai.siswa.id === siswaId);
            const kegiatan = siswa?.dataNilai.find(nilai=>nilai.idbaris_kegiatan === kegiatanId);
            const capaian = kegiatan?.capaian_profil_lulusan.find(nilai=>nilai.profil_lulusan_id === profilLulusanId);

            if (!siswa || !kegiatan || !capaian) {
                throw new Error(`Data capaian tidak ditemukan untuk siswa ${siswaId}, kegiatan ${kegiatanId}, dan profil lulusan ${profilLulusanId}`);
            }

            if (capaian.predikat === predikat) return;

            capaian.predikat = predikat;
            siswa.deskripsi_raport_kokurikuler = generateDeskripsiKokurikuler(siswa.dataNilai) ?? "";
        });
    }, [setDataNilai]);
    return (
        <TableWithScrolling className="text-[12px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={3}>No.</ThEdura>
                    <ThEdura rowSpan={3}>NISN</ThEdura>
                    <ThEdura rowSpan={3}>Nama Murid</ThEdura>
                    <ThEdura rowSpan={3}>Deskripsi Raport Kokurikuler</ThEdura>
                    {/* <ThEdura colSpan={countCols}>Ketercapaian Profil Lulusan</ThEdura> */}
                    <ThEdura colSpan={selectedKegiatan?.data_profil_lulusan_id.length}>Ketercapaian Profil Lulusan</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    {
                        koleksiKegiatan.map((keg, ikeg)=>
                            keg.data_profil_lulusan .map((pf, iPf)=>
                            
                                keg.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan && (
                                    <ThEdura key={keg.idbaris_kegiatan+''+iPf+''+ikeg} className="text-wrap text-[9px] capitalize" colSpan={pf.dataSubDimensi.length}>{pf.dimensi}</ThEdura>
                                )
                            
                            )
                        )
                    }
                </TRowEdura>
                <TRowEdura>
                    {
                        koleksiKegiatan.map((keg, ikeg)=>
                            keg.data_profil_lulusan_sheet.map((pf, iPf)=>
                                 keg.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan && <ThEdura className="text-wrap text-[8px] capitalize" key={keg.idbaris_kegiatan+''+iPf}>{pf.subdimensi}</ThEdura>
                            )
                        )
                    }
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataNilai?.map((nilaiKoku, iKoku)=>
                        <SiswaPenilaianRow
                            key={nilaiKoku.idbaris+"_"+nilaiKoku.siswa.id+"_"+iKoku}
                            nilaiKoku={nilaiKoku}
                            nomor={iKoku}
                            selectedKegiatanId={selectedKegiatan?.idbaris_kegiatan}
                            handleChangeValue={handleChangeValue}
                            isSubmiting={isSubmiting}
                        />
                    )
                }

                {/* {
                    dataNilai?.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.id+'_'+iSiswa}>
                            <TdEdura>{iSiswa + 1}</TdEdura>
                            <TdEdura>{siswa.nisn}</TdEdura>
                            <TdEdura>{siswa.pd_nama}</TdEdura>
                            <TdEdura>-</TdEdura>
                            {
                                !selectedKegiatan && <TdEdura/>
                            }
                            {
                                koleksiKegiatan.map((keg, ikeg)=>
                                
                                    keg.data_profil_lulusan_sheet.map((pf, iPf)=>
                                         keg.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan && 
                                         <TdEdura className="text-wrap" key={keg.idbaris_kegiatan+''+iPf}>
                                            <RadioGroup>
                                                <div className="flex">
                                                    <Label className={cn("text-[10px]",cp.predikat === ""?"bg-green-300":"")}>
                                                        <RadioGroupItem value=""/> -
                                                    </Label>
                                                </div>
                                                <div className="flex">
                                                    <Label className={cn("text-[10px]",cp.predikat === ""?"bg-green-300":"")}>
                                                        <RadioGroupItem value="Berkembang"/> Berkembang
                                                    </Label>
                                                </div>
                                                <div className="flex">
                                                    <Label className={cn("text-[10px]",cp.predikat === ""?"bg-green-300":"")}>
                                                        <RadioGroupItem value="Cakap"/> Cakap
                                                    </Label>
                                                </div>
                                                <div className="flex">
                                                    <Label className={cn("text-[10px]",cp.predikat === ""?"bg-green-300":"")}>
                                                        <RadioGroupItem value="Mahir"/>  Mahir 
                                                    </Label>
                                                </div>

                                            </RadioGroup>
                                        </TdEdura>
                                    )
                                )
                            }
                        </TRowEdura>
                    )
                }
                 */}
            </tbody>
        </TableWithScrolling>
    )
}