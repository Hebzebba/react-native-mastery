import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signup = () => {
  return (
    <View>
      <Text>signup</Text>
      <Link
        href="/(auth)/signin"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        Sign In
      </Link>
    </View>
  );
};

export default signup;
