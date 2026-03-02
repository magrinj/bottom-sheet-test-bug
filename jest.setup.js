jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'))
require('react-native-reanimated').setUpTests()
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View
  return {
    GestureHandlerRootView: View,
    Swipeable: View,
    DrawerLayout: View,
    State: {},
    ScrollView: require('react-native').ScrollView,
    PanGestureHandler: View,
    BaseButton: View,
    Directions: {},
    gestureHandlerRootHOC: jest.fn((component) => component),
  }
})
