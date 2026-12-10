# Dabba Daily – Tiffin Delivery User App (React Native · Expo)

## Run (Expo SDK 58)
```bash
npm install
npx expo start -c   # add --offline if api.expo.dev is unreachable
```
Requires the SDK 58 version of Expo Go on your phone.

## Folder structure
```
index.js                       registers the root component (required since SDK 53)
App.js                         entry: providers + navigator
src/
  theme/        colors.js, styles.js           design tokens + shared styles
  constants/    data.js                         menu, zones, slots, plan price
  utils/        helpers.js                      zone fee, date, VIP status colour
  context/      AppContext.js                   global state + AsyncStorage + auto-lock
  components/   Press, Btn, Field, Header, FadeIn, ZonePicker, Row, VipCard
  navigation/   RootNavigator.js (auth / tracking-lock / main), AppTabs.js, TabBar.js
  screens/
    auth/       AuthScreen            login, sign-up, forgot password
    home/       HomeScreen            search, menu cards, Single Plate / Monthly Plan
    order/      AddressScreen, PayScreen, TrackingScreen
    vip/        VipScreen, VipKycScreen, SetCardPasswordScreen
    profile/    ProfileScreen
```

## How the key rules are enforced
- **Tracking lock:** `RootNavigator` mounts ONLY `TrackingScreen` while `activeOrder` exists (persisted in AsyncStorage), and back is blocked.
- **VIP auto-lock:** `AppContext` re-locks on AppState change; `VipScreen` re-locks on tab blur.
- **Delivery fee:** `ZONES` in `constants/data.js`; total = item/plan price + `zoneOf(address).fee`.
- **VIP colours:** `vipStatus()` in `utils/helpers.js` (yellow ≤5 days / ≤4 tiffins, red when expired).

## Replace before production
- Auth, reset emails, card-password reset → real backend (hash passwords server-side).
- `PayScreen` → Razorpay/Cashfree + server-side signature verification.
- Order status & rider 4-digit verification → backend/WebSocket; delete the "Rider simulator" box in `TrackingScreen`.
- Aadhaar & selfie → compliant KYC provider; don't keep them in AsyncStorage.
