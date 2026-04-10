import { styled } from "nativewind";
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const StyledView = styled(View);

const Subscriptions = () => {
  return (
    <RNSafeAreaView className="flex-1 bg-background p-5">
      <StyledView className="flex-1 bg-background p-5">
        <Text>Subscriptions</Text>
      </StyledView  >
    </RNSafeAreaView>
  )
}

export default Subscriptions