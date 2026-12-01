import { useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'framer-motion'
import '@fontsource-variable/figtree/wght.css'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import './styles.css'
import GrowDashboard from './App'
import { growAsset } from './assets'

export default function GrowPage() {
  const [client] = useState(() => new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  }))

  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = description?.content
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    const previousIcon = favicon?.getAttribute('href')
    const previousIconType = favicon?.getAttribute('type')
    document.title = 'GROW · Peatland Weather Observatory'
    if (description) description.content = 'GROW: monitoring lahan gambut dan prediksi cuaca berbasis data.'
    if (favicon) { favicon.href = growAsset('logo.png'); favicon.type = 'image/png' }
    return () => {
      document.title = previousTitle
      if (description && previousDescription !== undefined) description.content = previousDescription
      if (favicon && previousIcon !== null && previousIcon !== undefined) favicon.href = previousIcon
      if (favicon && previousIconType !== null && previousIconType !== undefined) favicon.type = previousIconType
    }
  }, [])

  return (
    <div className="grow-app" data-theme="system">
      <QueryClientProvider client={client}>
        <MotionConfig reducedMotion="user">
          <GrowDashboard />
        </MotionConfig>
      </QueryClientProvider>
    </div>
  )
}
