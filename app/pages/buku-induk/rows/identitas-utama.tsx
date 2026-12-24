import type RaportToIndukKurmerBuilder from "~/domain/raport/raport-to-induk/build-raport-to-induk";

type Props = {
    tapel:string, 
    instansiasi?:RaportToIndukKurmerBuilder
}
export default function RowIdentitasUtama({instansiasi, tapel}:Props){
    
    return (
        
        <ol className="list-disc list-outside ps-4  text-[12px]">
            
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Kurikulum</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9 capitalize">{instansiasi?.dataUtama?.kurikulum}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Tahun Pelajaran</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{tapel}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Semester</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.semester}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Jenjang</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.jenjang}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Rombel</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.rombel}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Kepala Sekolah</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.kepsek}</div>
                <div className="col-span-2">NIP</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.kepsek_nip}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Wali Kelas</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.walikelas}</div>
                <div className="col-span-2">NIP</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.dataUtama?.walikelas_nip}</div>
            </li>
            <li className="grid grid-cols-12 w-full">
                <div className="col-span-2">Titimangsa Raport</div>
                <div className="col-span-1 text-end me-1">:</div>
                <div className="col-span-9">{instansiasi?.titimangsaDate?.toLocaleDateString('id-ID', {dateStyle:'full'})}</div>
            </li>
        </ol>
            
        
    )
}