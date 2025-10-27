'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';
import { useRouter } from 'next/navigation';
import SearchInput from './SearchInput';

import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
   const { isDark, toggleTheme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

 

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link href="/" className={styles.link}>Home</Link>
        <Link href="/books" className={styles.link}>Books</Link>
        <Link href = "/components/Createbook" className={styles.link}>form</Link>
      </div>
      <SearchInput />
      <div className={styles.navRight}>
        {isDark?<button onClick={toggleTheme} className= {styles.loginButton}>logout</button> :
        <Link href= "/Form" className={styles.loginButton}>Login</Link>
        } 
        </div>
    </nav>
  );
}
