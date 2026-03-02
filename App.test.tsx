import React, { useRef } from 'react'
import { View } from 'react-native'
import { render } from '@testing-library/react-native'
import { useBoundingClientRect } from '@gorhom/bottom-sheet/src/hooks/useBoundingClientRect'

/**
 * Minimal reproduction of the getBoundingClientRect crash.
 *
 * React Native's jest preset sets global.nativeFabricUIManager = {},
 * so isFabricInstalled() returns true. The useBoundingClientRect hook
 * then checks:
 *   if (ref.current.getBoundingClientRect !== null)
 *
 * But in react-test-renderer, getBoundingClientRect is `undefined`,
 * and `undefined !== null` is true, so the call crashes.
 */
const TestComponent = () => {
  const ref = useRef<View>(null)
  useBoundingClientRect(ref, () => {})
  return <View ref={ref} />
}

it('crashes with: ref.current.getBoundingClientRect is not a function', () => {
  render(<TestComponent />)
})
