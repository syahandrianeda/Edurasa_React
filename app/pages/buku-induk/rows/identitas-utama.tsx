import { TdEdura, TRowEdura } from "~/components/tabels/tabel-components";
import type { IdentitasTapelBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";

export default function RowIdentitasUtama({data, tapel, titimangsa}:{tapel:string, titimangsa:Date|null, data?:IdentitasTapelBukuIndukType}){
    return (
        <>
            <TRowEdura>
                <TdEdura colSpan={4} className="font-bold">1. Identitas Utama Kelas</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">a.</TdEdura>
                <TdEdura className="text-start border-e-0">Tahun Pelajaran</TdEdura>
                <TdEdura className="border-s-0" colSpan={2}>: {tapel}</TdEdura>
                
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">b.</TdEdura>
                <TdEdura className="text-start border-e-0">Kurikulum</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.kurikulum}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">c.</TdEdura>
                <TdEdura className="text-start border-e-0">Semester</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.semester}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">d.</TdEdura>
                <TdEdura className="text-start border-e-0">Jenjang</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.jenjang}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">e.</TdEdura>
                <TdEdura className="text-start border-e-0">Rombel</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.rombel}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">f.</TdEdura>
                <TdEdura className="text-start border-e-0">Kepala Sekolah</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.kepsek}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">g.</TdEdura>
                <TdEdura className="text-start border-e-0">NIP Kepala Sekolah</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.kepsek_nip}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">h.</TdEdura>
                <TdEdura className="text-start border-e-0">Wali Kelas</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.walikelas}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">i.</TdEdura>
                <TdEdura className="text-start border-e-0">NIP Wali Kelas</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {data?.walikelas_nip}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-end">j.</TdEdura>
                <TdEdura className="text-start border-e-0">Titimangsa Raport</TdEdura>
                <TdEdura className="border-s-0"  colSpan={2}>: {titimangsa?.toLocaleDateString('id-ID', {dateStyle:'full'})}</TdEdura>
            </TRowEdura>
        </>
    )
}