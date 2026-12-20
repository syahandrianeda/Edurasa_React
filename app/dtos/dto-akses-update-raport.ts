import type { AksesUpdateRaportAppType, AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";
import { resolveNumber, resolveString } from "./_resolver";

export default class DtoAksesUpdateRaport {
    static fromSheet(data:AksesUpdateRaportSheetType):AksesUpdateRaportAppType{
        return {
            idbaris: resolveNumber(data.idbaris), 
            rombel: resolveString(data.rombel), 
            editable: resolveNumber(data.editable) === 1,
            user_id: resolveNumber(data.user_id),
            oleh: resolveString(data.oleh),
            semester:resolveNumber(data.semester),
            tapel: resolveNumber(data.tapel),
            edited_by: resolveString(data.edited_by)
        }
    }

    static arrayFromSheet(data:AksesUpdateRaportSheetType[]):AksesUpdateRaportAppType[]{
        return data.map(this.fromSheet);
    }

    static fromApp(data:AksesUpdateRaportAppType):AksesUpdateRaportSheetType{
        return {
            ...data, 
            editable: data.editable ? 1: 0
        }
    }


}