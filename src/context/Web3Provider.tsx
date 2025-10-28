'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import { createAppKit } from '@reown/appkit/react'
import type { AppKitNetwork } from '@reown/appkit/networks'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { metadata, networks, projectId, wagmiAdapter } from '@/config/wagmi'

// Setup queryClient
const queryClient = new QueryClient()

// Biến để track xem AppKit đã được khởi tạo chưa
let appKitInitialized = false

export function Web3Provider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Chỉ khởi tạo AppKit một lần trên client-side
    if (!appKitInitialized && typeof window !== 'undefined') {
      createAppKit({
        adapters: [wagmiAdapter],
        projectId,
        networks: networks as unknown as [AppKitNetwork, ...AppKitNetwork[]],
        metadata,
        features: {
          analytics: true,
        }
      })
      appKitInitialized = true
    }
    setIsReady(true)
  }, [])

  // Chờ AppKit được khởi tạo trước khi render children
  if (!isReady) {
    return null
  }

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
