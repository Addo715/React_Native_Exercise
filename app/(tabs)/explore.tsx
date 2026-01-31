import React from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import uuid from "react-native-uuid"

const explore = () => {
  const users = [
    { id: "uuid.v4()", name: "John Doe" },
    { id: "uuid.v4()", name: "Jane Smith" },
    { id: "uuid.v4()", name: "Jane Smith" },
    { id: "uuid.v4()", name: "Jane Smith" },
    { id: "uuid.v4()", name: "Jane Smith" },
    { id: "uuid.v4()", name: "Bob Johnson" },
    { id: "uuid.v4()", name: "Bob Johnson" },
    { id: "uuid.v4()", name: "Bob Johnson" },
    { id: "uuid.v4()", name: "Alice Williams" },
    { id: "uuid.v4()", name: "Alice Williams" },
    { id: "uuid.v4()", name: "Alice Williams" },
    { id: "uuid.v4()", name: "Alice Williams" },
    { id: "uuid.v4()", name: "Alice Williams" },
    { id: "uuid.v4()", name: "Alice Williams" },
  ];

  return (
    <SafeAreaView>
      <FlatList 
      data={users}
      renderItem={({item})=>(
        <View>
          <Text>{item.name}</Text>
        </View>

  )}
      keyExtractor={(item) => item.id}
      />
      

   
    </SafeAreaView>
  );
};

export default explore;

const styles = StyleSheet.create({});
