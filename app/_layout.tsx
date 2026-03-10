import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6200ee', // Warna ungu Material Design (atau ganti sesuai selera)
        },
        headerTintColor: '#fff', // Warna teks tombol Back dan Judul jadi Putih
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Welcome Devin' }} />
      <Stack.Screen name="home" options={{ title: 'Navigation List' }} />
      <Stack.Screen name="email" options={{ title: 'Email List' }} />
      <Stack.Screen name="userList" options={{ title: 'User List' }} />
      <Stack.Screen name="profile" options={{ title: 'User Profile' }} />
    </Stack>
  );
}