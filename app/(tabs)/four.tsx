import { StyleSheet } from "react-native";

import InterstitialAdComponent from "@/components/InterstitialAd";
import { Text, View } from "@/components/Themed";

export default function TabFourScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📺 插頁廣告</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <Text style={styles.subtitle}>全屏廣告體驗</Text>
      <Text style={styles.description}>
        通常在應用自然轉換點顯示，例如關卡完成或遊戲結束
      </Text>
      <InterstitialAdComponent />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>點擊「加載插頁廣告」加載廣告</Text>
        <Text style={styles.infoText}>
          加載成功後點擊「顯示插頁廣告」展示全屏廣告
        </Text>
        <Text style={styles.infoText}>廣告關閉後將自動重新加載</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    marginBottom: 10,
    opacity: 0.7,
  },
  separator: {
    marginVertical: 15,
    height: 1,
    width: "80%",
  },
  infoContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  infoText: {
    fontSize: 12,
    marginVertical: 5,
    textAlign: "center",
  },
});
