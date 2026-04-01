import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signin = () => {
  return (
    <View>
      <Text>signin</Text>
      <Link
        href="/(auth)/signup"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        Sign Up
      </Link>
    </View>
  );
};

export default signin;
