import type { ParamRequestAppScript } from "~/configs/appscript-sheet";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { dataAbsensiTypeSlice } from "~/context-reduct/global-state/absensi-slice";
import type { RootState } from "~/context-reduct/store";
import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { getNumberFromString } from "~/lib/get-number";
import { namaTab } from "~/lib/nama-tab-environment";

export interface ResultParamEnloade{
    unStated:DataSheetNeeeded[], 
    param:ParamRequestAppScript[],
    needCall:boolean,
    stateNotLaoded:Record<string, any>[], 
    notProvidedState :DataSheetNeeeded[],
    dataAbsensiKelasIni?:dataAbsensiTypeSlice
}

export default class BuildParamLoaded{
    private readonly unState:DataSheetNeeeded[] = [];
    public fokusObjectState?:Partial<RootState>;
    public stateHasCollection:RootState[]=[];
    /** sheetCollection ini menandakan bahwa sheet akan dikoleksikan ke property data */
    private readonly sheetCollection:string[];
    private summaryCall:boolean = false;
    private reqParam:ParamRequestAppScript[];
    public sheetToBeParam:DataSheetNeeeded[];
    
    constructor(private readonly stateRedux:RootState, private readonly sheetNeeded:DataSheetNeeeded[]){
        this.sheetCollection = [
            'absensi', 
            'tabungan', 
            'nilai_1',
            'nilai_2',
            'nilai_3',
            'nilai_4',
            'nilai_5',
            'nilai_6',

            
            'induk_1314',
            'induk_1415',
            'induk_1516',
            'induk_1617',
            'induk_1718',
            'induk_1819',
            'induk_1920',
            'induk_2021',
            'induk_2122',
            'induk_2223',
            'induk_2324',
            'induk_2425',
            'induk_2526',
            'induk_2627',
            'induk_2728',
            'induk_2829',
            
        ]
        this.sheetToBeParam = [];
        this.reqParam =[]
    }
    
    get needCall(){
        return this.summaryCall;
    }

    get param(){
        return this.reqParam;
    }
    get state(){
        return this.stateRedux
    }

    evaluate():this{
        /** apakah sheetData sudah diload?
         * ------
         * caranya, find di dalam state
         */
        this.sheetToBeParam = [];
        this.reqParam = [];
        for(const sheet of this.sheetNeeded){
            const {sheet:sheetRequest, tab} = sheet;
            if(this.sheetCollection.includes(sheetRequest)){
                /** check sheet berikut karena tidak ada `name` untuk sheeet ini */
                if(sheetRequest === 'absensi'){
                    const spliting = tab.split('_')
                    const nama_rombel = spliting[spliting.length-1]
                    const foundData = this.state.absensiSiswa.dataAbsensi.find(s=>s.nama_rombel === nama_rombel);
                    if(!foundData){
                        this.sheetToBeParam.push(sheet)
                    }
                }
                if(sheetRequest === 'tabungan'){
                    if(tab.includes('tabungan')){
                        const spliting = tab.split('_')
                        const nama_rombel = spliting[spliting.length-1];
                        
                        const foundData = this.state.tabungan?.data.find(s=>s.nama_rombel === nama_rombel);
                        if(!foundData){
                            this.sheetToBeParam.push(sheet)
                        }
                    }

                    if(tab.includes('keuangan_')){
                        const spliting = tab.split('_')
                        const user_id = spliting[spliting.length-1]
                        const foundData = this.state.keuangan.data.find(s=>s.user_id  === Number(user_id));
                        if(!foundData){
                            this.sheetToBeParam.push(sheet)
                        }
                    }

                    if(tab.includes('kategori_akses')){
                        if(!this.state.kategoriKeuangan.loaded){
                            this.sheetToBeParam.push(sheet)
                        }
                    }

                }

                if(sheetRequest.includes('nilai_')){
                    const tabName = namaTab(tab);
                    const jenjang = sheetRequest.replace('nilai_',"");
                    const jenjangNumber = Number(jenjang);
                    const foundData = this.state.responTagihan.data.find(s=>s.jenjang === jenjangNumber);
                    const foundRekapHarian = this.state.harian.data.find(s=>s.jenjang === jenjangNumber)
                    const foundRekapMidSemester = this.state.midSemester.data.find(s=>s.jenjang === jenjangNumber)
                    const foundRekapAkhirSemester = this.state.akhirSemester.data.find(s=>s.jenjang === jenjangNumber)
                    const foundRekapUs = this.state.us.data.find(s=>s.jenjang === jenjangNumber)
                    const foundRekapRemedialPengayaan = this.state.remdialPengayaan.data.find(s=>s.jenjang === jenjangNumber)

                    const foundSettingRaportJenjang = this.state.settingRaport.data.find(s=>s.jenjang === jenjangNumber);
                    const foundNilaiRaport = this.state.nilaiRaport.data.find(s=>s.jenjang === jenjangNumber);
                    const foundRaportKokurikuler = this.state.raportKokurikuler.data.find(s=>s.jenjang === jenjangNumber);
                    /**
                     */
                    
                    if(!foundData){
                        if(tab.includes('respon_tagihan_')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }

                    if(!foundRekapHarian){
                        if(tab === namaTab('harian')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    } 
                    
                    if(!foundRekapMidSemester){
                        if(tab === namaTab('mid_semester')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }
                    if(!foundRekapAkhirSemester){
                        if(tab === namaTab('akhir_semester')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }
                    if(!foundRekapUs){
                        if(tab === namaTab('us')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }
                    
                    if(!foundRekapRemedialPengayaan){
                        if(tab === namaTab('remedial_pengayaan')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }
                    if(!foundSettingRaportJenjang){
                        if(tab === namaTab('setting_raport')){
                            this.sheetToBeParam.push(sheet);
                            continue;

                        }
                    }
                    if(!foundNilaiRaport){
                        if(tab === namaTab('nilai_raport')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    };

                    if(!foundRaportKokurikuler){
                        if(tab === namaTab('raport_kokurikuler')){
                            this.sheetToBeParam.push(sheet);
                            continue;
                        }
                    }

                    

                }

                if(sheetRequest.includes('induk_')){
                    
                    const tapel = getNumberFromString(sheetRequest);
                    //** nanti buatkan state redux untuk buku induk */
                    const foundtapel = this.state.bukuInduk.data.find(s=>s.tapel === tapel);
                    if(!foundtapel){
                        this.sheetToBeParam.push(sheet);
                    }
                    // if(found)
                }

            }else{
                /** `name` di state redux identik dengan nama tab, 
                 * tapi kadang tab terdapat versiTrial*/
                const namaTab = tab.replace("trial_","");
                /**cek langsung di stateRedux */
                const check = Object.values(this.state).find(s=>s.name === namaTab)
                if(check){
                    if(!check.loaded){
                        this.sheetToBeParam.push(sheet);
                    }
                }
            }
        }
        const AppSheet = new AppScriptSheet();
        this.sheetToBeParam.forEach(({sheet, tab, ...params})=>{
            const idss = AppSheet.currentMacro['ss_'+sheet];
            
        
                const ob:ParamRequestAppScript = {
                    idss,
                    tab,
                    ...params
                };
                this.reqParam.push(ob);
        })
        // this.fokusObjectState =  Object.fromEntries(Object.entries(this.state).filter(([k, v])=>this.sheetNeeded.map(m=>m.tab).includes(v.name) && !v.loaded))

        return this;
    }


    filteringSheetNeedHasCollection(){
        /** variabel harus dicek di property `data`-nya. */
        const sheetNeedHasCollection =  this.sheetNeeded.filter(s=>this.sheetCollection.includes(s.sheet));
        /** variabel untuk mengecek `loaded` secara langsung*/
        const sheetNeedCheckStateImmadiately = this.sheetNeeded.filter(s=>!this.sheetCollection.includes(s.sheet));
        return {sheetNeedHasCollection, sheetNeedCheckStateImmadiately}
    }






}