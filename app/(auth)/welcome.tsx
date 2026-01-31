import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import logo from '@/assets/images/ship.png'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'
const Onboarding= () => {
  return (
    <SafeAreaView>
      <View className='items-center mt-[15rem] '>
           <Image source={logo}
               className='w-[20rem] h-[20rem] '
            />
      </View>
       {/* text */}
      <View>
        <Text className='text-center font-bold text-3xl text-gray-800'>Free Delivery Offers</Text>
        <Text className='text-center p-4 text-gray-600'>All your favorite foods in one place, you order, we deliver.
        Fast, fresh, and delicious meals.</Text>
      </View>
<View className='items-center'>
    <Link href='/(tabs)/Home' asChild>
      <TouchableOpacity className='bg-[#FF7622] px-[8em] rounded-xl '>
        <Text className='text-white text-center p-4 font-bold'>GET STARTED</Text>
      </TouchableOpacity>
    </Link>
</View>
    </SafeAreaView>
  )
}
export default Onboarding
const styles = StyleSheet.create({})