export default function getStringTapelByShortTapel(tapel?:number):string|null{
    if(!tapel) return null
    return String(tapel).slice(0,2).padStart(4,"20")+"/"+String(tapel).slice(2,4).padStart(4,"20")
}