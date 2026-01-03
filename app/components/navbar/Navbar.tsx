import { HomeIcon } from '@primer/octicons-react';
import Link from 'next/link';
import React from 'react';
import { ActiveLink } from '../active-link/ActiveLink';

export const Navbar = () => {

  const navItems = [
    {path: '/about', text: 'About'},
    {path: '/pricing', text: 'Pricing'},
    {path: '/contact', text: 'Contact'}
  ]
    

  return (
    <nav className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded'>        
        <Link href={'/'} className='flex items-center'>
          <HomeIcon className='mr-1'/>
          <span>Home</span>
        </Link>

        <div className='flex flex-1'></div>

        {navItems.map( navItem => (
          // <Link key={navItem.path} className='mr-3' href={navItem.path}>{navItem.text}</Link>
          <ActiveLink key={navItem.path} path={navItem.path} text={navItem.text}/>
          // o lo pude haber hecho asi <ActiveLink key={navItem.path} {...navItem}/>
          ))
        }

    </nav>
  )
}
