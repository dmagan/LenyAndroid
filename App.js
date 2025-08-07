import React from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView, BackHandler, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  // هندل کردن دکمه‌ی «بازگشت» در اندروید
  React.useEffect(() => {
    if (Platform.OS === 'android') {
      const onBackPress = () => {
        Alert.alert(
          'خروج',
          'آیا می‌خواهید از اپ خارج شوید؟',
          [
            { text: 'خیر', style: 'cancel' },
            { text: 'بله', onPress: () => BackHandler.exitApp() },
          ],
          { cancelable: true }
        );
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar style="auto" />
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <WebView
            source={{ uri: 'https://app.lenytoys.ir/' }}
            style={styles.webview}
            startInLoadingState={true}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            injectedJavaScript={`
              document.querySelectorAll('input, textarea').forEach(el => {
                el.addEventListener('focus', () => {
                  setTimeout(() => { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);
                });
              });
              true;
            `}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff'
  },
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
