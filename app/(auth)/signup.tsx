import { router } from "expo-router";
import { ArrowBigLeft, Eye } from "lucide-react-native";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const SignUp = () => {
  return (
    <SafeAreaView className="bg-[#000626] flex-1">
      <TouchableOpacity
        onPress={() => router.back()}
        className="bg-white  p-4  m-4 self-start rounded-full"
      >
        <ArrowBigLeft />
      </TouchableOpacity>
      {/* text */}
      <View className="items-center mt-10 mb-10">
        <Text className="text-gray-100 font-bold text-4xl">Sign Up</Text>
        <Text className="text-gray-100 text-2xl">
          Please sign up to get started
        </Text>
      </View>
      {/* forms */}
      <View className="bg-white flex-1 rounded-t-3xl p-8">
        {/* name */}
        <View className="mb-4">
          <Text className="px-2">NAME</Text>
          <TextInput
            placeholder="John Doe"
            className="bg-[#EDF3F8] p-4 py-6 rounded-2xl mt-2"
          />
        </View>
        {/* email */}
        <View className="mb-4">
          <Text className="px-2">EMAIL</Text>
          <TextInput
            placeholder="John Doe"
            className="bg-[#EDF3F8] p-4 py-6 rounded-2xl mt-2"
          />
        </View>
        {/* password */}
        <View className="mb-4 relative">
          <Text className="px-2">PASSWORD</Text>
          <View className="relative">
            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              className="bg-[#EDF3F8] p-4 py-6 rounded-2xl pr-14"
              secureTextEntry={true}
            />
            <TouchableOpacity className="absolute right-4 top-1/2 -translate-y-1/2">
              <Eye color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>
        {/* re-type */}
        <View className="mb-4">
          <Text className="px-2">RE-TYPE PASSWORD</Text>
          <View className="relative">
            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              className="bg-[#EDF3F8] p-4 py-6 rounded-2xl pr-14"
              secureTextEntry={true}
            />
            <TouchableOpacity className="absolute right-4 top-1/2 -translate-y-1/2">
              <Eye color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default SignUp;
