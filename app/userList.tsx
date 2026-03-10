import React, { useState } from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { Avatar, Card, Text, Searchbar, Chip, Divider, Appbar } from 'react-native-paper';
import { Link, Stack } from "expo-router";
import styles from "./AppStyles";
import userData from "./data.json";

export default function UserList() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredUsers = userData.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f0f2f5' }}>
      {/* Searchbar dari Week 4 */}
      <View style={{ padding: 15 }}>
        <Searchbar
          placeholder="Search users..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={{ elevation: 2, backgroundColor: 'white' }}
        />
      </View>

      <ScrollView contentContainerStyle={{ padding: 15, alignItems: 'center' }}>
        {filteredUsers.map((user, index) => (
          <Card key={index} style={{ width: 340, marginBottom: 15, borderRadius: 12 }}>
            <Link href={{
              pathname: "/profile",
              params: { userName: user.name, userEmail: user.email, userPhoto: user.photo_url }
            }} push asChild>
              <TouchableOpacity>
                <Card.Title
                  title={user.name}
                  titleStyle={{ fontWeight: 'bold' }}
                  subtitle={user.email}
                  left={(props) => (
                    <Avatar.Image {...props} source={{ uri: user.photo_url }} />
                  )}
                  right={(props) => (
                    <View style={{ marginRight: 15 }}>
                      <Chip 
                        icon="circle" 
                        selectedColor={index % 2 === 0 ? "green" : "orange"}
                        compact
                      >
                        {index % 2 === 0 ? "Online" : "Away"}
                      </Chip>
                    </View>
                  )}
                />
                <Divider style={{ marginHorizontal: 15 }} />
                <Card.Content style={{ marginTop: 10 }}>
                  <Text variant="bodySmall" style={{ color: 'grey' }}>BIO</Text>
                  <Text variant="bodyMedium">Professional developer at UMN.</Text>
                </Card.Content>
              </TouchableOpacity>
            </Link>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}