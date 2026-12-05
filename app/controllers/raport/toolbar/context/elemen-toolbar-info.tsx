import { Field, FieldContent, FieldGroup } from "~/components/ui/field";
import { Label } from "~/components/ui/label";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { DataSourceOlahRaportSelection, type SourceOlahRaport, type SourceOlahRaportSelection } from "./olah-nilai-context";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import {useMemo} from 'react';

export type SourceOlahRaportContextSelected = {
    sourceRekapRaport:SourceOlahRaport
}
export default function ElemenToolbarInfo(){
 
    const {value, updateExtra} = useFilterContext<SourceOlahRaportContextSelected>();
    const handleChange = (value:string) => {
        updateExtra(draft=>{
            const found = DataSourceOlahRaportSelection.find(s=>s.source === value);
            draft.sourceRekapRaport = found?.source ?? 'raportSiap'
        })
    }

    const descriptonSelected = useMemo(()=>{
        const source = value?.extra?.sourceRekapRaport;
        if(!source) return DataSourceOlahRaportSelection[0];
        return DataSourceOlahRaportSelection.find(s=>s.source === source);

    }, [value?.extra?.sourceRekapRaport]);

 
    return (
        <div className=" p-2 text-xs">
            <div className="relative flex md:flex-row flex-col mt-5 bg-sky-300 rounded-bl-2xl p-2 gap-2">
                <div className="absolute -top-4 left-0 ps-2 pe-4 bg-sky-300 rounded-tr-2xl">Sumber Data Rekap Raport</div>
                <div className="w-full border bg-sky-200 p-2 shadow-md inner-shadow-sky-800 rounded-md">
                    <RadioGroup value={value?.extra?.sourceRekapRaport ?? 'raportSiap'} onValueChange={handleChange}>
                        {
                            DataSourceOlahRaportSelection.map((source, iSource)=>
                                <div className="flex" key={source.source}>
                                    <RadioGroupItem value={source.source} id={source.source}/>
                                    <Label className="text-[10px]" htmlFor={source.source}>{source.label}</Label>
                                </div>
                            )
                        }
                    </RadioGroup>
                </div>
                <div className="w-full border p-2 text-[10px] bg-sky-100">
                    {
                        descriptonSelected?.description
                    }
                    
                </div>
            </div>
            
        </div>
    )
}