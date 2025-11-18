'use client'

import { userAtom } from "@/store/user"
import { useAtomValue } from "jotai"
import Link from "next/link"

export default function Header() {
  const user = useAtomValue(userAtom)
  return (
    <div style={{
      position: 'sticky',
      top: 0,
      left: 0,
      width: '100%',
      height: '64px',
      display: 'flex',
      justifyContent: "center",
      background: 'white'
    }}>
      <div style={{
        width: '1440px',
        maxWidth: "100%",
        height: "auto",
        display: 'flex',
        justifyContent: "space-between",
        background: "white",
        alignItems: "center",
        padding: "0 20px"
      }}>
        <Link href="/app">Mea Community</Link>
        <p>{user?.name}</p>
      </div>
    </div>
  )
}