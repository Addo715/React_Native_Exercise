import React from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { users } from "../../constants";

const Explore = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={users}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const Icon = item.icon;

          return (
            <View className="w-1/2 p-1">
              <View className="bg-white mb-4 rounded-2xl p-2 shadow-lg mx-2 mt-4">
                <Image source={item.image} className="w-[8rem] h-[10rem]" />

                <Text className="mb-2 italic font-medium">{item.title}</Text>

                <Text className="italic">{item.description}</Text>

                <View className="flex-row justify-between items-center mt-4">
                  <Text className="italic font-bold">{item.price}</Text>

                  {/* ICON */}
                  {Icon && (
                    <View className="bg-orange-500 rounded-full p-2 self-end">
                      <Icon size={18} color="white" />
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Explore;
