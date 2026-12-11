import type { EventHandler, MouseEvent, ReactNode } from "react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import type { ModalActions, ModalState } from "~/components/modals/modal-provider";
import { cn } from "~/lib/utils";

type Props = {
    label:string,
    className?:string
    children?:ReactNode,
    callback: (e:MouseEvent<HTMLButtonElement>)=>void
}
export default function ButtonModalBukuInduk(
    {
        label='Riwayat Induk', 
        callback,
        className,
        children
    }:Props){
        
        return <ButtonCommitAwesome labelButton={label} onClick={callback}  className={cn('px-4 py-0 text-[12px]', className)}>{children}</ButtonCommitAwesome>
}