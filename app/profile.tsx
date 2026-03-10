import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Avatar, Text, Card, Button } from "react-native-paper";

export default function Profile() {
  const { userName, userEmail, userPhoto } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f2f5' }}>
      <Card style={{ width: '85%', padding: 20, alignItems: 'center', borderRadius: 20 }}>
        <Avatar.Image size={120} source={{ uri: userPhoto as string }} style={{ alignSelf: 'center' }} />
        <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginTop: 15, textAlign: 'center' }}>
          {userName}
        </Text>
        <Text variant="bodyLarge" style={{ color: 'grey', marginBottom: 20, textAlign: 'center' }}>
          {userEmail}
        </Text>
        <Button mode="contained" onPress={() => {}} style={{ borderRadius: 10 }}>
          Message User
        </Button>
      </Card>
    </View>
  );
}