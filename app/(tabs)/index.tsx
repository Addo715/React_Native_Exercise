import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
  return (
    <SafeAreaView className="flex-1 bg-rose-100">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="flex-1 items-center justify-center px-6 py-10">
          
          {/* Profile Image Circle */}
          <View className="mb-8 mt-4">
            <View className="w-32 h-32 rounded-full bg-white items-center justify-center shadow-lg">
              <View className="w-28 h-28 rounded-full bg-gray-200 overflow-hidden">
                {/* Replace with actual image */}
                <View className="w-full h-full bg-gradient-to-b from-rose-300 to-rose-400" />
              </View>
            </View>
            <Text className="text-4xl font-bold text-white text-center mt-4">Hello</Text>
          </View>

          {/* Sign Up Card */}
          <View className="w-full bg-white rounded-3xl shadow-2xl p-6 mb-6">
            <Text className="text-2xl font-bold text-gray-800 mb-6 text-center">Sign Up</Text>

            {/* Full Name Input */}
            <View className="mb-4">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Full Name"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                />
              </View>
            </View>

            {/* Email Input */}
            <View className="mb-4">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Email"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Username Input */}
            <View className="mb-4">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Username"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone Input */}
            <View className="mb-4">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Phone Number"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Password Input */}
            <View className="mb-4">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Password"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                  secureTextEntry
                />
                <Text className="text-red-500 text-lg ml-2"></Text>
              </View>
            </View>

            {/* Confirm Password Input */}
            <View className="mb-6">
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
                <Text className="text-red-500 text-lg mr-3"></Text>
                <TextInput
                  placeholder="Confirm Password"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 text-gray-800 text-base"
                  secureTextEntry
                />
                <Text className="text-red-500 text-lg ml-2"></Text>
              </View>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity className="bg-red-500 rounded-full py-4 shadow-lg mb-4">
              <Text className="text-white text-center font-bold text-lg">SIGN UP</Text>
            </TouchableOpacity>

            {/* Footer Links */}
            <View className="flex-row justify-between items-center mt-2">
              <TouchableOpacity>
                <Text className="text-red-500 text-sm font-medium">Forgot Password?</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text className="text-red-500 text-sm font-medium">Log in</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Social Sign Up Options */}
          <View className="w-full space-y-3 mb-4">
            <TouchableOpacity className="bg-white rounded-full py-3 px-6 shadow-md flex-row items-center justify-center mb-3">
              <Text className="text-gray-700 font-medium">Continue with Google</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="bg-white rounded-full py-3 px-6 shadow-md flex-row items-center justify-center">
              <Text className="text-gray-700 font-medium">Continue with Apple</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({})