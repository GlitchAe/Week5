import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Stack.Screen options={{ title: "Welcome" }} />
      <Link href="/home">
        <Text style={{ color: 'blue', fontSize: 18 }}>GO TO NAVIGATION LIST</Text>
      </Link>
    </View>
  );
}