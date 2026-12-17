'use client'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'

import { useEffect, useState } from 'react'

declare const ym: (id: number, method: string, link: string) => void

const base = 'https://vladimir.vovk.in'
const METRIKA = Number(process.env.NEXT_PUBLIC_METRIKA) ?? 0

export default function Metrika() {
  const [ready, setReady] = useState(false)

  const pathname = usePathname()
  const searchParams = useSearchParams()

  const params = searchParams.toString()
  const urlParams = params ? `?${params}` : ''
  const link = `${base}${pathname}${urlParams}`

  useEffect(() => {
    if (ready) ym(METRIKA, 'hit', link)
  }, [ready, link])

  return (
    <Script id="metrika" strategy="lazyOnload" onReady={() => setReady(true)}>
      {`
        (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
        })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA}', 'ym');

        ym(${METRIKA}, 'init', {defer: true, ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
      `}
    </Script>
  )
}
