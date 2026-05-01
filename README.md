# Expo AdMob Banner 應用程式

這是一個使用 Google AdMob 測試 Banner 廣告的 Expo iOS 應用程式。

## 功能

- 使用 Expo Router 進行導航
- 集成 React Native Google Mobile Ads
- 顯示 AdMob 測試 Banner 廣告

## 前置需求

- Node.js 16+
- npm 或 yarn
- Xcode（用於 iOS 開發）
- Expo CLI（全局安裝會有幫助）

## 安裝步驟

### 1. 安裝依賴

```bash
npm install
```

### 2. 設定 AdMob App ID（可選）

編輯 [components/AdMobBanner.tsx](components/AdMobBanner.tsx)，將 AdMob App ID 替換為你的實際 ID：

```typescript
const GAD_APP_ID =
  Platform.OS === "ios"
    ? "ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyyyy"
    : "ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy";
```

### 3. 運行應用程式

#### 運行 iOS 版本：

```bash
npm run ios
```

或者使用 Expo Go：

```bash
npx expo start
# 然後選擇運行在 iOS 開發伺服器
```

## 測試 AdMob 廣告

### 測試 ID

目前應用程式使用 Google 提供的測試 ID，不會從 AdMob 賬戶中扣除費用：

- **App ID**: 使用測試 ID
- **Banner Ad Unit ID**: `TestIds.BANNER` 自動提供

### 查看真實廣告

要查看真實廣告，請按照以下步驟操作：

1. **獲取 Google AdMob 賬戶**：
   - 訪問 [Google AdMob](https://admob.google.com)
   - 創建或登錄你的 AdMob 賬戶

2. **創建應用程式**：
   - 在 AdMob 儀表板中創建新應用程式
   - 獲取你的 App ID

3. **創建 Ad Unit**：
   - 為你的應用程式創建 Banner Ad Unit
   - 獲取 Ad Unit ID

4. **更新代碼**：
   - 將 [components/AdMobBanner.tsx](components/AdMobBanner.tsx) 中的 `GAD_APP_ID` 和 `BANNER_AD_UNIT_ID` 替換為你的真實 ID

## 文件結構

```
.
├── app/                      # 應用主目錄
│   ├── (tabs)/              # Tab 導航
│   │   ├── index.tsx        # 首頁（展示 AdMob Banner）
│   │   └── two.tsx          # Tab 2
│   ├── _layout.tsx          # 根佈局
│   └── modal.tsx            # 模態窗口
├── components/
│   ├── AdMobBanner.tsx      # AdMob Banner 元件
│   └── ...                  # 其他元件
├── app.json                 # Expo 配置
├── package.json             # 依賴配置
└── tsconfig.json            # TypeScript 配置
```

## AdMob Banner 元件

### 使用方法

```typescript
import AdMobBanner from '@/components/AdMobBanner';

export default function MyScreen() {
  return (
    <View>
      {/* 你的其他內容 */}
      <AdMobBanner />
    </View>
  );
}
```

### 元件詳情

- **位置**：[components/AdMobBanner.tsx](components/AdMobBanner.tsx)
- **廣告類型**：Anchored Adaptive Banner
- **特性**：
  - 自動加載
  - 非個性化廣告（COPPA 相容）
  - 錯誤日誌記錄

## 故障排除

### 廣告不顯示

1. 確保已調用 `initializeMobileAds()`
2. 檢查控制台日誌中的錯誤訊息
3. 確保使用正確的 Account ID 和 Ad Unit ID
4. 在測試時可能需要 2-3 分鐘才能看到廣告

### 常見錯誤

- **"google-mobile-ads not initialized"**: 確保調用了 `initializeMobileAds()`
- **"Ad failed to load"**: 檢查 Ad Unit ID 是否正確，或等待一段時間再試

## 相關資源

- [React Native Google Mobile Ads](https://www.npmjs.com/package/react-native-google-mobile-ads)
- [Google AdMob 文檔](https://admob.google.com/home)
- [Expo 文檔](https://docs.expo.dev/)
- [Expo Router 文檔](https://expo.github.io/router/introduction)

## 注意事項

- 此應用程式目前使用測試 ID，不會產生真實收入
- 在生產應用中使用真實 Ad Unit ID 前，務必進行充分測試
- 遵循 Google AdMob 政策以避免賬戶被停用

## 許可證

MIT
