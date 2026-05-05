import { ScrollView, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";

export default function TabTwoScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Google AdMob 廣告類型說明</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📱 Tab One - Banner 廣告</Text>
        <Text style={styles.description}>
          在應用底部或頂部持續顯示的橫幅廣告，用戶可以與應用同時互動
        </Text>
      </View>

      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎁 Tab Three - 獎勵廣告</Text>
        <Text style={styles.description}>
          用戶主動選擇觀看完整視頻廣告以獲得應用內獎勵，如虛擬貨幣、解鎖內容等
        </Text>
      </View>

      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📺 Tab Four - 插頁廣告</Text>
        <Text style={styles.description}>
          全屏廣告，通常在應用自然轉換點顯示，如關卡完成、遊戲結束或頁面切換
        </Text>
      </View>

      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>使用說明</Text>
        <Text style={styles.infoText}>• 點擊各個標籤頁查看對應的廣告類型</Text>
        <Text style={styles.infoText}>
          • 使用 Google AdMob 測試 ID 進行測試
        </Text>
        <Text style={styles.infoText}>• 生產環境請更換為真實的 Ad Unit ID</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  section: {
    marginVertical: 20,
    paddingHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    marginBottom: 12,
    opacity: 0.7,
    lineHeight: 20,
  },
  separator: {
    marginVertical: 16,
    height: 1,
    width: "100%",
  },
  infoContainer: {
    marginVertical: 20,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    marginVertical: 4,
    lineHeight: 18,
  },
});
