import { useCallback, useEffect } from "react";
import { SelectField } from "~/components/fields/fields";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import { Field } from "~/components/ui/field";
import { Label } from "~/components/ui/label";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { useAppSelector } from "~/context-reduct/hook";
import { getNumberFromString } from "~/lib/get-number";
import { getRiwayatSemesterWithJenjang, type RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester";
import { cn } from "~/lib/utils";
import { DataTypeRiwayatBukuInduk, type TypeRiwayatDataBukuInduk } from "./TypeRiwayatDataBukuInduk";
import getStringTapelByShortTapel from "~/lib/get-string-tapel-by-tapel-short";

export type RiwayatTapelControlerType = {
    riwayatTapelSelected?:RiwayatJenjangPerSemester
    typeDataRiwayat?: TypeRiwayatDataBukuInduk
};

export default function KontrolRiwayatRaport(){
    const rombel = useAppSelector(st=>st.fokusRombel.value) ?? '';
    const jenjang = getNumberFromString(rombel)
    const riwayatTapel: RiwayatJenjangPerSemester[] = getRiwayatSemesterWithJenjang(jenjang, new Date(  ));
    const {value, updateExtra} = useFilterContext< RiwayatTapelControlerType>()

    const onChange = useCallback((v:string)=>{
        
        if(!v) return;
        
        const extrax = v.split('_') ;
        const tapel = Number(extrax[0]);
        const semester = Number(extrax[1]);
        const jenjang = Number(extrax[2]);
        
        const found = riwayatTapel.find(s=>s.jenjang === jenjang && s.tapel === tapel && s.semester === semester);
        
        updateExtra(draft=>{
            if(found){
                 draft.riwayatTapelSelected = found
                 draft.typeDataRiwayat= DataTypeRiwayatBukuInduk.at(0)
            }else{
                 draft.riwayatTapelSelected = undefined;
                 draft.typeDataRiwayat= undefined;
                 
            };
        })
    },[rombel]);    

    useEffect(()=>{
        updateExtra(draft=>{
            draft.riwayatTapelSelected = undefined;
            draft.typeDataRiwayat= undefined;
        })
    }, [rombel])

    const onChangeTypeData = useCallback((v:string)=>{
        const found = DataTypeRiwayatBukuInduk.find(s=>s.value === v);
        updateExtra(draft=>{
            if(found){
                draft.typeDataRiwayat= found
            }else{
                draft.typeDataRiwayat= undefined;
            }
        })
    }, [])

    if(riwayatTapel.length === 0){
        return (
            <div className="w-full  min-h-[calc(20dvh)] flex justify-center items-center">
                Tidak punya riwayat tahun pelajaran dan semester untuk  saat ini
            </div>
        )
    }
    return  (

        <div className={cn("rounded-t-lg w-full min-h-[calc(20dvh)] mx-auto bg-linear-to-br from-sky-300 to-sky-200  dark:from-sky-800 dark:to-sky-700",
                        "dark:shadow-md dark:inner-shadow-100",
                        "text-[12px]",
                        "grid md:grid-cols-2 grid-cols-1 gap-2",
                        "relative py-2"
        )}>
            <div className="border overflow-hidden rounded-2xl shadow-sky-300 shadow-sm  bg-linear-to-tl from-sky-400 to-sky-300 dark:from-sky-800 dark:to-sky-700  inner-shadow-sky-700">
                <div className="pb-4 shadow-md  h-full inner-shadow-sky-800 bg-linear-to-bl px-2 from-sky-400 to-sky-300  dark:from-sky-800 dark:to-sky-700">
                    <div className="absolute top-4 dark:bg-sky-900 ps-2 pe-4 rounded-se-xl shadow-md inner-shadow-sky-300">Tahun Pelajaran - Semester</div>
                    <Field className="mt-6 ">
                        <Select
                            value={(value?.extra?.riwayatTapelSelected?.tapel ?? '')+'_'+(value?.extra?.riwayatTapelSelected?.semester ?? '')+'_'+(value?.extra?.riwayatTapelSelected?.jenjang ?? '')}
                            onValueChange={onChange}
                            
                        >
                            <SelectTrigger className="rounded-s-none rounded-b-none rounded-tr-3xl border shadow-sm bg-linear-to-tl from-sky-400 to-sky-300 dark:from-sky-800 dark:to-sky-700  inner-shadow-sky-700">
                                <SelectValue placeholder="Pilih Riwayat Tahun Pelajaran"></SelectValue>

                            </SelectTrigger>
                            
                            <SelectContent className=" border shadow-sm bg-linear-to-tl from-sky-400 to-sky-300 dark:from-sky-800 dark:to-sky-700  inner-shadow-sky-700">
                                {
                                    riwayatTapel.map((rt, iRt)=>
                                        <SelectItem 
                                            key={rt.tapel+'_'+rt.semester+'_'+rt.jenjang+"_"+iRt} 
                                            value={String(rt.tapel+'_'+rt.semester+'_'+rt.jenjang)}>
                                            <div>Tapel {getStringTapelByShortTapel(rt.tapel)}</div>
                                            <div>Semester {rt.semester}</div>
                                            <div>Kelas {rt.jenjang}</div>
                                        </SelectItem>
                                    )
                                }
                            </SelectContent>
                        </Select>
                    </Field>
                    <div className="text-[10px] shadow-md inner-shadow-sky-600">
                        <div className="bg-sky-200 dark:bg-sky-700 dark:border shadow-sky-500 shadow-md border rounded-xl p-4 mt-2">
                        Pilihan Tahun Pelajaran dan Semester ini, dihitung berdasarkan jumlah riwayat tahun pelajaran dan semester normal yang diikuti murid. Mungkin saja, ada murid yang melebih jumlah riwayat tapel karena <strong>tinggal kelas</strong>. Untuk melacak data siswa siswa tinggal kelas, Anda dapat mengambilnya di fitur menu <strong>Buku Induk</strong>

                        </div>
                        
                    </div>
                </div>
            </div>
            <div className="border overflow-hidden rounded-2xl shadow-sky-300 shadow-sm  bg-linear-to-tl from-sky-400 to-sky-300 dark:from-sky-800 dark:to-sky-700  inner-shadow-sky-700">
                <div className="pb-4 shadow-md  h-full inner-shadow-sky-800 bg-linear-to-bl px-2 from-sky-400 to-sky-300  dark:from-sky-800 dark:to-sky-700">
                    <div className="absolute top-4 dark:bg-sky-900 ps-2 pe-4 rounded-se-xl shadow-md inner-shadow-sky-300">Data</div>
                    <RadioGroup 
                        value={value?.extra?.typeDataRiwayat?.value ?? ''} 
                        onValueChange={onChangeTypeData} 
                        className={cn("flex flex-col md:flex-row shadow-md shadow-sky-700 p-1 mt-6")}>
                            <div className="w-full space-y-1 rounded text-xs h-fit p-1 shadow-sm border shadow-sky-300 bg-linear-to-tl from-sky-400 to-sky-300 dark:from-sky-800 dark:to-sky-700  inner-shadow-sky-700">
                                {
                                    DataTypeRiwayatBukuInduk.map((data, iData)=>
                                        <div className="flex items-center gap-3" key={data.value}>
                                            <RadioGroupItem 
                                                value={data.value} 
                                                id={data.value} />
                                            <Label htmlFor={data.value} className="text-[10px]">{data.label}</Label>
                                        </div>
                                    )
                                }
                            </div>
                    </RadioGroup>
                </div>
            </div>
            
        </div>
    )
}