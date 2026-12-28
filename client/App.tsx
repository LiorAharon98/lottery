import * as SplashScreen from "expo-splash-screen";
import { useState, useEffect, useCallback, Component, ReactNode } from "react";
import { Provider } from "react-redux";
import store from "./store/Index";
import { LogBox, View, Text } from "react-native";
import DataProvider from "./context/Data";
import AppContainer from "./AppContainer";
import "./language/Data";

LogBox.ignoreLogs(["Invalid prop `textStyle` of type `array` supplied to `Cell`, expected `object`"]);

SplashScreen.preventAutoHideAsync().catch(() => {});

class RootErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("RootErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
          <Text>Error on loading</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } catch (e) {
        console.warn(e);
      } finally {
        if (mounted) {
          setAppIsReady(true);
        }
      }
    }

    prepare();
    return () => {
      mounted = false;
    };
  }, []);

  const hideSplash = useCallback(async () => {
    try {
      await SplashScreen.hideAsync();
    } catch (e) {
      console.warn("SplashScreen.hideAsync failed:", e);
    }
  }, []);

  useEffect(() => {
    if (appIsReady) {
      hideSplash();
    }
  }, [appIsReady, hideSplash]);

  if (!appIsReady) {
    return null;
  }

  return (
    <RootErrorBoundary>
      <View style={{ flex: 1 }} onLayout={hideSplash}>
        <Provider store={store}>
          <DataProvider>
            <AppContainer />
          </DataProvider>
        </Provider>
      </View>
    </RootErrorBoundary>
  );
}
