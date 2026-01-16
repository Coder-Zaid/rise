'use client'

import React, { useMemo, useEffect } from 'react'
import dynamic from 'next/dynamic'

const DotShaderComponent = React.lazy(() => import('./dot-shader-component'))

export const DotScreenShader = () => {
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
        {/* Loading fallback */}
      </div>
    )
  }

  return (
    <React.Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />}>
      <DotShaderComponent />
    </React.Suspense>
  )
}
