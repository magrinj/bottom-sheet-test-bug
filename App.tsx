import React, { useRef } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet'

const App = () => {
  const bottomSheetRef = useRef<BottomSheet>(null)

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.inner}>
        <Text>Content behind bottom sheet</Text>
      </View>
      <BottomSheet ref={bottomSheetRef} snapPoints={['25%', '50%']}>
        <BottomSheetView style={styles.contentContainer}>
          <Text>Hello from BottomSheet</Text>
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  contentContainer: { flex: 1, alignItems: 'center' },
})

export default App
