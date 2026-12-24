import {useCallback, useEffect, useMemo, useState} from 'react';
import {type JSONContent} from '@tiptap/react';
import { HtmlRenderer } from '~/components/editor-tip-tap/renderer/HtmlRenderer';
import TiptapEditorSoalSimpleModal from '~/components/editor-tip-tap/rte-formulir/TiptapEditorSoalSimpleModal';


export default function PgTunggalModal({
    valueJsonParent, 
    index,  
    onChangeValueJsonItem
    }:{
        valueJsonParent:JSONContent, 
        index:number,
        onChangeValueJsonItem:(index:number, content:string)=>void,
    }){
    const [valueJson, setValueJson] = useState<JSONContent>(valueJsonParent);
    
    const html = useMemo(()=>{

        return HtmlRenderer({document:valueJson})
    },[valueJson]);

    useEffect(()=>{
        onChangeValueJsonItem(index, html)
    },[html, onChangeValueJsonItem])

    return (
        <TiptapEditorSoalSimpleModal valueJson={valueJson} onChangeJson={setValueJson}/>
    )
}