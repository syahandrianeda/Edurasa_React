import type { EkskrakurikurikulerDataType, EkskulAppType, NilaiEkskulSiswa } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"
import type {Updater} from "use-immer";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import { useEffect, useState } from "react";

type NilaiEkskulProperty = "ekskul_nilai" | "ekskul_deskripsi";

type Props = {
    data: EkskrakurikurikulerDataType[],
    updateData :Updater<EkskrakurikurikulerDataType[]>
    ekskul_name:EkskulAppType['nama']
    isSubmitting:boolean
}
export default function TableOlahNilaiEkstrakurikuler({data, updateData, ekskul_name, isSubmitting}:Props){
    const [inputAllNilai, setInputAllNilai] = useState("")
    const [inputAllDeskripsi, setInputAllDeskripsi] = useState("")
    const dataEkskulTerpilih = data.filter(siswa =>
        siswa.nilaiEkskul.some(nilaiEkskul => nilaiEkskul.ekskul_name === ekskul_name)
    )

    useEffect(() => {
        setInputAllNilai("")
        setInputAllDeskripsi("")
    }, [ekskul_name])

    const handlerInputAllColumns = (keyProperty:NilaiEkskulProperty, value:string) =>{
        if(keyProperty === 'ekskul_nilai'){
            setInputAllNilai(value);
        }else{
            setInputAllDeskripsi(value);
        }

        updateData(draft=>{
            draft.forEach(currentSiswa=>{
                const currentEkskul = currentSiswa.nilaiEkskul.find(
                    nilaiEkskul => nilaiEkskul.ekskul_name === ekskul_name
                )
                if(currentEkskul){
                    currentEkskul[keyProperty] = value
                }
            })
        })
    }

    const handlerInputRow = (idsiswa:number, keyProperty:NilaiEkskulProperty, value:string) => {
        updateData(draft => {
            const currentSiswa = draft.find(siswa => siswa.idsiswa === idsiswa)
            if(!currentSiswa) return

            const currentEkskul = currentSiswa.nilaiEkskul.find(
                nilaiEkskul => nilaiEkskul.ekskul_name === ekskul_name
            )
            if(currentEkskul){
                currentEkskul[keyProperty] = value
            }
        })
    }

   
    
    return (
        <TableWithScrolling className="md:w-10/12 mx-auto text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura>No.</ThEdura>
                    <ThEdura>Nama Anggota Ekstrakurikuler</ThEdura>
                    <ThEdura>
                        {
                            (!ekskul_name || dataEkskulTerpilih.length === 0) && 'Pilih Ekskul/tidak ada anggota'
                        }
                        {
                            (ekskul_name && dataEkskulTerpilih.length>0) && (
                                <div className="flex flex-col w-full">
                                    <label htmlFor="textarea_all_nilai">Nilai</label>
                                    <textarea 
                                        disabled={isSubmitting} 
                                        id="textarea_all_nilai" 
                                        cols={3} 
                                        value={inputAllNilai ?? ''}
                                        onChange={(e)=>handlerInputAllColumns('ekskul_nilai', e.currentTarget.value) }
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder="Ketikkan Nilai untuk diisi diseluruh kolom"></textarea>
                                </div>

                            )
                        }
                    </ThEdura>
                    <ThEdura>
                        {
                            (!ekskul_name || dataEkskulTerpilih.length === 0) && 'Pilih Ekskul/tidak ada anggota'
                        }
                        {
                            (ekskul_name && dataEkskulTerpilih.length > 0) && (
                                <div className="flex flex-col w-full">
                                    <label htmlFor="textarea_all_deskripsi">Keterangan</label>
                                    <textarea 
                                        disabled={isSubmitting} 
                                        id="textarea_all_deskripsi" 
                                        cols={3} 
                                        value={inputAllDeskripsi ?? ''}
                                        onChange={(e)=>handlerInputAllColumns('ekskul_deskripsi', e.currentTarget.value)}
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder="Ketikkan deskripsi keterangan nilai untuk diisi diseluruh kolom"></textarea>
                                </div>

                            )
                        }
                    </ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataEkskulTerpilih.length === 0 ? (
                        <TRowEdura>
                            <TdEdura colSpan={4} className="text-center">Tidak ada anggota untuk eksetrakurikuler {ekskul_name}</TdEdura>
                        </TRowEdura>
                    ):(
                        dataEkskulTerpilih.map((ekskul, iEkskul)=>
                            <TRowEdura key={ekskul.idsiswa}>
                                <TdEdura className="text-center">{iEkskul+1}.</TdEdura>
                                <TdEdura>{ekskul.namasiswa}</TdEdura>
                                <TdEdura className="p-0 w-1/3">
                                    {
                                       ekskul.nilaiEkskul.map((currentNilaiMapel:NilaiEkskulSiswa, iCurrentNilaiMapel:number)=>
                                            ekskul_name && currentNilaiMapel.ekskul_name === ekskul_name && (
                                                <textarea 
                                                    disabled={isSubmitting} key={iCurrentNilaiMapel+''+currentNilaiMapel.ekskul_name} 
                                                    cols={3} 
                                                    className="w-full p-1 text-center bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                                    placeholder="" 
                                                    value={currentNilaiMapel.ekskul_nilai ?? ''}
                                                    onChange={e => handlerInputRow(ekskul.idsiswa, 'ekskul_nilai', e.currentTarget.value)}
                                                />
                                            )
                                        )
                                    }
                                </TdEdura>
                                <TdEdura className="p-0 w-2/3">
                                    {
                                         ekskul.nilaiEkskul.map((currentNilaiMapel:NilaiEkskulSiswa, iCurrentNilaiMapel:number)=>
                                            ekskul_name && currentNilaiMapel.ekskul_name === ekskul_name && (
                                                <textarea 
                                                    disabled={isSubmitting}  
                                                    key={iCurrentNilaiMapel+''+currentNilaiMapel.ekskul_name} 
                                                    cols={3} 
                                                    className="w-full p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                                    placeholder="" 
                                                    value={currentNilaiMapel.ekskul_deskripsi ?? ''}
                                                    onChange={e => handlerInputRow(ekskul.idsiswa, 'ekskul_deskripsi', e.currentTarget.value)}
                                                />
                                            )
                                        )
                                    }</TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}