import { useRouter } from 'next/router'
import React from 'react'

function Detail() {
    const router=useRouter()
    const {detail}=router.query
  return (
    <div>Detail:{detail}</div>
  )
}

export default Detail