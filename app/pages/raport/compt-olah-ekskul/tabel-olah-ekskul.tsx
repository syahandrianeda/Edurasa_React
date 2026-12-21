import type { Updater } from "use-immer"
import { useCallback, type ChangeEvent } from "react"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { EkskrakurikurikulerDataType, EkskulAppType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"

type Props = {
    data: EkskrakurikurikulerDataType[],
    updateData :Updater<EkskrakurikurikulerDataType[]>
    ekskul_name:EkskulAppType['nama']
    isSubmitting:boolean
}
export default function TableOlahEkskul({data, ekskul_name, updateData, isSubmitting}:Props){
    const siswaAll = data.length > 0 && data.every(s=>s.nilaiEkskul.some(n=>n.ekskul_name === ekskul_name));
    const handleSelectCurrentSiswa = useCallback((e:ChangeEvent<HTMLInputElement>, index:number)=>{
        const {checked} = e.currentTarget;
        updateData(draft=>{
            const siswa = draft.find(s=>s.idsiswa === index);
            if (!siswa) {
                alert('siswa undefined');
                return;
            }

            const alreadySelected = siswa.nilaiEkskul.some(s => s.ekskul_name === ekskul_name);

            if (checked && !alreadySelected) {
                if (siswa.nilaiEkskul.length < 3) {
                    siswa.nilaiEkskul.push({ ekskul_name, ekskul_nilai: null, ekskul_deskripsi: null })
                }
            } else if (!checked && alreadySelected) {
                siswa.nilaiEkskul = siswa.nilaiEkskul.filter(s => s.ekskul_name !== ekskul_name)
            }
            siswa.countEkskul = siswa.nilaiEkskul.filter(s=>Boolean(s.ekskul_name)).length
        })

    }, [ekskul_name, updateData]);

    const handleSelectAll = useCallback((e: ChangeEvent<HTMLInputElement>)=>{
        const {checked} = e.currentTarget;
        updateData(draft=>{
            draft.forEach(siswa=>{
                const alreadySelected = siswa.nilaiEkskul.some(s => s.ekskul_name === ekskul_name);

                if (checked && !alreadySelected && siswa.nilaiEkskul.length < 3) {
                    siswa.nilaiEkskul.push({ ekskul_name, ekskul_nilai: null, ekskul_deskripsi: null })
                } else if (!checked && alreadySelected) {
                    siswa.nilaiEkskul = siswa.nilaiEkskul.filter(s => s.ekskul_name !== ekskul_name)
                }

                siswa.countEkskul = siswa.nilaiEkskul.filter(s=>Boolean(s.ekskul_name)).length;
            })
        })

    },[ekskul_name, updateData]);

    
    return (
        <TableWithScrolling className="text-[10px] w-10/12 mx-auto">
            <thead>
                <TRowEdura>
                {
                ekskul_name && (
                    <ThEdura className="max-w-10">
                    <div className="flex flex-col text-[8px]">
                        <input type="checkbox" checked={siswaAll} onChange={handleSelectAll} disabled={isSubmitting}/>
                        <span>Pilih Semua</span>
                    </div>
                    </ThEdura>
                    )
                }
                    <ThEdura>No</ThEdura>
                    <ThEdura>Nama Siswa</ThEdura>
                    <ThEdura>Jumlah Ekskul yang diikuti</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                        <TRowEdura>
                            <TdEdura className="text-center" colSpan={4}>Belum ada data</TdEdura>
                        </TRowEdura>
                    ):(
                        data.map((ekskul, iEkskul)=>
                            <TRowEdura key={ekskul.idsiswa + '_'+ iEkskul}>
                                {
                                ekskul_name && (
                                    <TdEdura className="text-center">
                                        <input 
                                            type="checkbox" 
                                            checked={ekskul.nilaiEkskul.some(s=>s.ekskul_name === ekskul_name)} 
                                            disabled={!ekskul.nilaiEkskul.some(s=>s.ekskul_name === ekskul_name) && ekskul.nilaiEkskul.length >= 3 && isSubmitting}
                                            onChange={(e)=>handleSelectCurrentSiswa(e, ekskul.idsiswa)}
                                            />
                                    </TdEdura> )
                                }
                                <TdEdura className="text-center">{iEkskul+1}</TdEdura>
                                <TdEdura className="text-start">[{ekskul.idsiswa}]{ekskul.namasiswa}</TdEdura>
                                <TdEdura className="text-start">
                                    <p>{ekskul.countEkskul === 0 ? 'Tidak mengikuti semua ekskul': ekskul.countEkskul + ' Ekskul'}</p>
                                    {
                                        ekskul.countEkskul>0 && (
                                            <ol className="list-disc ps-6">
                                                {
                                                    ekskul.nilaiEkskul.map((itemEkskul, iItemEkskul)=>
                                                        itemEkskul.ekskul_name !=="" && <li key={itemEkskul.ekskul_name+'_'+iItemEkskul}>{itemEkskul.ekskul_name}</li>
                                                    )
                                                }
                                            </ol>
                                        )
                                    }
                                    
                                </TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}