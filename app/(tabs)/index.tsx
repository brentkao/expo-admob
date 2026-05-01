import { StyleSheet } from "react-native";

import AdMobBanner from "@/components/AdMobBanner";
import { Text, View } from "@/components/Themed";

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google AdMob 測試示例</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <Text style={styles.subtitle}>以下是 AdMob 測試 Banner 廣告：</Text>
      <AdMobBanner />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          這是使用 Google AdMob 測試 ID 的演示廣告。
        </Text>
        <Text style={styles.infoText}>
          在實際應用中，請用真實的 Ad Unit ID 替換。
        </Text>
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
    marginBottom: 10,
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
