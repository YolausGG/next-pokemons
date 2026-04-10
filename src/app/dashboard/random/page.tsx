import { cacheLife } from "next/cache"

export default async function Page() {
  'use cache'
  cacheLife({
    stale: 5, //  5 segudos antes de volverse obsoleto 
    revalidate: 10, // 10 segundos para revalidarse
    // expire: 86400 // tiempo en el que expira
  })
  const buildId = crypto.randomUUID()
  return <p>Build ID: {buildId}</p>
}