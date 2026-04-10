import "@/global.css";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const StyledView = styled(View);

export default function App() {
  return (
    <RNSafeAreaView className="flex-1 bg-background p-5">
      <StyledView className="flex-1 bg-background p-5">
        <Text className="text-xl font-bold text-blue-500">
          Welcome!
        </Text>
        <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">
          Get Started
        </Link>
        <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">
          Sign In
        </Link> 
        <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">
          Sign Up
        </Link>
        <Link href="/subscriptions/spotify">
          Spotify Subscription
        </Link>
        <Link href={{
          pathname: "/subscriptions/[id]",
          params: { id: "claude" },
        }}>Claude Max Subscription
        </Link>
      </StyledView>
    </RNSafeAreaView>
  );
}