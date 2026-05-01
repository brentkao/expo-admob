import React from "react";
import { StyleSheet, View } from "react-native";
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from "react-native-google-mobile-ads";

/**
 * AdMob Banner 元件
 * 使用 Google AdMob 測試 ID 顯示測試廣告
 */
export default function AdMobBanner() {
  return (
    <View style={styles.adContainer}>
      <BannerAd
        unitId={TestIds.BANNER}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdFailedToLoad={(error) => {
          console.log("廣告加載失敗:", error);
        }}
        onAdLoaded={() => {
          console.log("廣告加載成功");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  adContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    width: "100%",
  },
  banner: {
    width: "90%",
    height: 50,
    backgroundColor: "#E8E8E8",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CCCCCC",
  },
  bannerText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  bannerSubtext: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
  },
});
