export default function switichingNameFormatSheet(key:string):string{
    if(key.includes('skor_')){
        return 'number';
    }
    
    if(['idbaris','publikasi_id', 'siswa_id'].includes(key)){
        return 'number'
    }

    if(['start_time', 'end_time'].includes(key)){
        return 'datetime'
    }

    return 'text'
}