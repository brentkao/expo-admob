import React, { useEffect, useRef, useState } from "react";
import { Alert, Button, StyleSheet, View } from "react-native";
import {
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from "react-native-google-mobile-ads";

let rewardedAd: any = null;

export default function RewardedAdComponent({
  userId = "10002",
}: {
  userId?: string;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const unsubscribeRef = useRef<(() => void)[]>([]);

  useEffect(() => {
    // 創建獎勵廣告
    const createRewardedAd = async () => {
      rewardedAd = RewardedAd.createForAdRequest(TestIds.REWARDED, {
        requestNonPersonalizedAdsOnly: true,
      });

      // 監聽加載成功
      const unsubscribeLoaded = rewardedAd.addAdEventListener(
        RewardedAdEventType.LOADED,
        () => {
          console.log("獎勵廣告加載成功");
          setIsLoaded(true);
        },
      );

      // 監聽用戶獲得獎勵
      const unsubscribeReward = rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        (reward: any) => {
          console.log(`用戶獲得獎勵: ${reward.amount} ${reward.type}`);

          // 獲得獎勵後，重新加載下一個廣告
          setIsLoaded(false);
          setTimeout(async () => {
            try {
              setIsLoading(true);
              console.log("開始 preload 下一個獎勵廣告");
              await rewardedAd.load();
              console.log("Preload 下一個獎勵廣告成功");
            } catch (error) {
              console.log("Preload 下一個獎勵廣告失敗:", error);
            } finally {
              setIsLoading(false);
            }
          }, 100);
        },
      );

      // 保存取消訂閱函數
      unsubscribeRef.current = [unsubscribeLoaded, unsubscribeReward];

      // 頁面打開時自動 preload 第一個廣告
      setTimeout(async () => {
        try {
          console.log("開始 preload 獎勵廣告");
          setIsLoading(true);
          await rewardedAd.load();
          console.log("Preload 獎勵廣告成功");
        } catch (error) {
          console.log("Preload 獎勵廣告失敗:", error);
        } finally {
          setIsLoading(false);
        }
      }, 100);
    };

    createRewardedAd();

    // 清理時移除監聽器
    return () => {
      unsubscribeRef.current.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  const watchVideoForReward = async () => {
    if (!rewardedAd) {
      Alert.alert("錯誤", "廣告未初始化");
      return;
    }

    // 如果已加載，直接顯示
    if (isLoaded) {
      try {
        await rewardedAd.show();
      } catch (error) {
        console.log("顯示獎勵廣告失敗:", error);
      }
    } else if (isLoading) {
      // 如果正在加載中，提示用戶稍候
      Alert.alert("提示", "廣告載入中，請稍候...");
    } else {
      // 未加載且未在加載中，先加載再顯示
      try {
        console.log("開始加載並顯示獎勵廣告");
        setIsLoading(true);
        await rewardedAd.load();
        await rewardedAd.show();
      } catch (error) {
        Alert.alert("錯誤", "廣告加載或顯示失敗");
        console.log("廣告加載或顯示失敗:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          title={isLoading ? "廣告加載中..." : "觀看影片領取獎勵"}
          onPress={watchVideoForReward}
          color="#2196F3"
          disabled={isLoading}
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
