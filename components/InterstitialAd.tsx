import React, { useEffect, useRef, useState } from "react";
import { Alert, Button, StyleSheet, View } from "react-native";
import {
  AdEventType,
  InterstitialAd,
  TestIds,
} from "react-native-google-mobile-ads";

let interstitialAd: any = null;

export default function InterstitialAdComponent() {
  const [isLoaded, setIsLoaded] = useState(false);
  const unsubscribeRef = useRef<(() => void)[]>([]);

  useEffect(() => {
    // 創建插頁廣告
    const createInterstitialAd = async () => {
      interstitialAd = InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);

      // 監聽加載成功
      const unsubscribeLoaded = interstitialAd.addAdEventListener(
        AdEventType.LOADED,
        () => {
          console.log("插頁廣告加載成功");
          setIsLoaded(true);
        },
      );

      // 監聽加載失敗
      const unsubscribeFailed = interstitialAd.addAdEventListener(
        AdEventType.ERROR,
        (error: any) => {
          console.log("插頁廣告加載失敗:", error);
          Alert.alert("錯誤", "插頁廣告加載失敗");
          setIsLoaded(false);
        },
      );

      // 監聽廣告關閉
      const unsubscribeClosed = interstitialAd.addAdEventListener(
        AdEventType.CLOSED,
        async () => {
          console.log("插頁廣告已關閉");
          setIsLoaded(false);
          // 廣告關閉後重新加載
          try {
            await interstitialAd.load();
          } catch (error) {
            console.log("重新加載插頁廣告失敗:", error);
          }
        },
      );

      // 保存取消訂閱函數
      unsubscribeRef.current = [
        unsubscribeLoaded,
        unsubscribeFailed,
        unsubscribeClosed,
      ];

      // 事件監聽設置完成後，延遲一點再加載
      setTimeout(async () => {
        try {
          console.log("開始初始化加載插頁廣告");
          await interstitialAd.load();
          console.log("初始化加載插頁廣告成功");
        } catch (error) {
          console.log("初始化加載失敗:", error);
        }
      }, 100);
    };

    createInterstitialAd();

    // 清理時移除監聽器
    return () => {
      unsubscribeRef.current.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  const loadInterstitial = async () => {
    if (!interstitialAd) {
      Alert.alert("錯誤", "廣告未初始化");
      return;
    }
    try {
      await interstitialAd.load();
    } catch (error) {
      Alert.alert("錯誤", "插頁廣告加載失敗");
      console.log("插頁廣告加載失敗:", error);
    }
  };

  const showInterstitial = async () => {
    if (!interstitialAd || !isLoaded) {
      Alert.alert("提示", "廣告未加載，請先點擊加載");
      return;
    }
    try {
      await interstitialAd.show();
    } catch (error) {
      console.log("顯示插頁廣告失敗:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          title="加載插頁廣告"
          onPress={loadInterstitial}
          color="#FF9800"
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="顯示插頁廣告"
          onPress={showInterstitial}
          color="#F44336"
          disabled={!isLoaded}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 20,
    alignItems: "center",
  },
  buttonContainer: {
    marginVertical: 8,
    width: "80%",
    borderRadius: 8,
    overflow: "hidden",
  },
});
