import { StyleSheet } from "react-native";

import RewardedAdComponent from "@/components/RewardedAd";
import { Text, View } from "@/components/Themed";

export default function TabThreeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎁 獎勵廣告</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <Text style={styles.subtitle}>用戶觀看廣告後獲得獎勵</Text>
      <Text style={styles.description}>如遊戲中的虛擬貨幣或特殊道具</Text>
      <RewardedAdComponent />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>點擊「加載獎勵廣告」加載廣告</Text>
        <Text style={styles.infoText}>
          加載成功後點擊「顯示獎勵廣告」觀看廣告
        </Text>
        <Text style={styles.infoText}>觀看完整廣告後將獲得獎勵</Text>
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
