'use client';

import Link from 'next/link';
import style from './ActiveLink.module.css'; // para poder importar esos modulos de css tiene que tener la palabra module el file
import { usePathname } from 'next/navigation';

interface Props {
    path:string;
    text: string;
}

export const ActiveLink = ({path, text}: Props) => {

    const pathName = usePathname();
    // console.log(pathName);
    
  return (
    <Link className={`${style.link} ${ (pathName === path )  && style['activeLink']}`} href={path}>{text}</Link>
  )
}
