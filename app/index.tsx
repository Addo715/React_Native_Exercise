import { Image, TouchableOpacity, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import logo from "@/assets/images/ship.png";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";

const index = () => {
//  const [isLoading, setIsLoading] = useState(true);

// useEffect(() => {
//   const timer = setTimeout(() => {
//     setIsLoading(false);
//   }, 2500);

//   return () => clearTimeout(timer);
// }, []);


//     if(isLoading){
//       return(
//         <View className="bg-[#fff2c5] flex-1 justify-center items-center">
//           <Image source={logo} className="w-[20rem] h-[20rem]"/>
//         </View>
//       )
//     }

  
  return (
    <SafeAreaView >
      <View className="items-center mt-[15rem]">
        <Image source={logo} className="w-[20rem] h-[20rem]" />
      </View>

      {/* text */}
      <View>
        <Text className="text-center font-bold text-3xl text-gray-800">
          {" "}
          Free Delivery Offers
        </Text>
        <Text className="text-center p-4 text-gray-600">
          {" "}
          All your favorite foods in one place you order, we deliver.
           Fast, fresh, and delicious meals.
        </Text>
      </View>

 <View className="items-center">
 <Link href='/Home' asChild>
      <TouchableOpacity className="bg-[#FF7622] px-[6em] rounded-xl">
        <Text className="text-white text-center p-5 font-bold">GET STARTED</Text>
      </TouchableOpacity>
      </Link>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({});
