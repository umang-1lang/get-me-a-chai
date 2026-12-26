"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import { useState } from 'react'

const Navbar = () => {
    const { data: session } = useSession()
    const [showdropdown, setShowdropdown] = useState(false)
//     if(session) {
//     return <>
//       Signed in as {session.user.email} <br/>
//       <button onClick={() => signOut()}>Sign out</button>
//     </>
//   }
    return (
        <nav className='bg-gray-900 text-white flex justify-between px-4 md:h-16 items-center flex-col md:flex-row '>
            
              <Link className="logo font-bold flex justify-center items-center text-lg gap-2" href={"/"}>
                <svg viewBox="0 0 64 64" width="44"  fill="none" strokeLinecap="round" strokeWidth="4">
                    <style>{`.s{animation:s 1.5s infinite}@keyframes s{0%{opacity:0;transform:translateY(6px)}50%{opacity:1}to{opacity:0;transform:translateY(-6px)}}`}</style>
                    {[20, 30, 40].map((x, i) => <path key={x} className="s" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} 22q-5-5 0-9t0-9`} stroke="#fff" />)}
                    <path d="M12 28h40v14a14 14 0 0 1-14 14H26a14 14 0 0 1-14-14z" fill="#fff" />
                    <path d="M52 32c12 0 10 16-2 15M10 61h44" stroke="#fff" />
                    <path d="M16 32h32" stroke="#c2782f" />
                </svg>

                <span>GetMeaChai!</span>
                </Link>
            
            {/* <ul className='flex justify-between gap-4'>
                <li>Home</li>
                <li>About</li>
                <li>Projects</li>
                <li>Sign Up</li>
                <li>Login</li>

            </ul> */}
            <div className=''>
                  {session && <>
          <button onClick={() => setShowdropdown(!showdropdown)} onBlur={() => {
            setTimeout(() => {
              setShowdropdown(false)
            }, 100);
          }} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="text-white mx-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-2 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">Account<svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
            </svg>
          </button>

          <div id="dropdown" className={`z-10 ${showdropdown ? "" : "hidden"} absolute left-[15px] top-12 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
            <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
              <li>
                <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashboard</Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your Page</Link>
              </li>
              <li>
                <Link onClick={() => signOut()} href="/login" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</Link>
              </li>
            </ul>
          </div></>
        }

                { session && <button type="button" 
                className="text-white bg-gradient-to-br from-purple-600
                 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 
                 focus:outline-none focus:ring-blue-300
                  dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 
                  py-2.5 text-center leading-5" onClick={()=>{signOut()}}>Logout
                  </button> }

               {!session && <Link href={"/login"}>
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Login</button> 
              </Link> }
            </div>

        </nav>
    )
}

export default Navbar
