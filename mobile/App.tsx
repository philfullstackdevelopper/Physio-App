import { useCallback, useEffect, useRef, useState, type ComponentRef } from "react";
import { BackHandler, Linking, Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import * as WebBrowser from "expo-web-browser";
import * as Application from "expo-application";
import * as Print from "expo-print";
import * as Notifications from "expo-notifications";
import NetInfo from "@react-native-community/netinfo";
import { WebView, type WebViewMessageEvent, type WebViewNavigation } from "react-native-webview";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { START_URL, USER_AGENT_MARK } from "./src/config";
import { isOpeningPage, isPassingPage, opensInApp, toSiteUrl } from "./src/links";
import { getPushToken, notificationUrl } from "./src/push";
import { OfflineScreen } from "./src/Screens";
import { Opening } from "./src/Opening";

// Appli EasyPhysio : le site easyphysio.fr, mêmes écrans téléphone, dans une
// vraie appli (voir src/config.ts et README.md).

SplashScreen.preventAutoHideAsync().catch(() => {});

const USER_AGENT = `${USER_AGENT_MARK}/${Application.nativeApplicationVersion ?? "1.0.0"} (${Platform.OS})`;

function Shell() {
  const webRef = useRef<ComponentRef<typeof WebView>>(null);
  const insets = useSafeAreaInsets();
  const [url, setUrl] = useState(START_URL);
  const [offline, setOffline] = useState(false);
  // La dernière page a-t-elle échoué à se charger ?
  const failed = useRef(false);
  const [canGoBack, setCanGoBack] = useState(false);
  const pushToken = useRef<string | null>(null);
  const askedPush = useRef(false);
  const [opening, setOpening] = useState(false);
  // Écran bleu d'ouverture (src/Opening.tsx) : devant la page jusqu'à ce qu'elle soit prête.
  const [launching, setLaunching] = useState(true);
  const [pageReady, setPageReady] = useState(false);
  const launched = useCallback(() => setLaunching(false), []);
  const hideLaunchImage = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const open = useCallback((raw: string | null | undefined) => {
    const target = toSiteUrl(raw);
    if (target) setUrl(`${target}${target.includes("?") ? "&" : "?"}_=${Date.now()}`);
  }, []);

  // Lien d'invitation / QR code (« universal link ») qui a ouvert l'appli, et
  // notification touchée alors que l'appli était fermée.
  useEffect(() => {
    Linking.getInitialURL().then(open);
    Notifications.getLastNotificationResponseAsync().then((r) => open(notificationUrl(r)));
    const linkSub = Linking.addEventListener("url", (e) => open(e.url));
    const notifSub = Notifications.addNotificationResponseReceivedListener((r) => open(notificationUrl(r)));
    return () => {
      linkSub.remove();
      notifSub.remove();
    };
  }, [open]);

  // Hors connexion : écran natif (le bouton « Réessayer » recharge la page).
  useEffect(
    () =>
      NetInfo.addEventListener((s) => {
        if (s.isConnected === false) setOffline(true);
        // Réseau revenu : on rend la main là où la personne en était (une
        // séance en cours n'est pas perdue) ; on recharge seulement si la
        // page n'avait pas pu s'afficher.
        else if (s.isConnected) {
          if (failed.current) webRef.current?.reload();
          failed.current = false;
          setOffline(false);
        }
      }),
    [],
  );

  // Bouton « retour » d'Android : page précédente du site.
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (canGoBack) {
        webRef.current?.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [canGoBack]);

  const sendTokenToPage = useCallback(() => {
    if (!pushToken.current) return;
    const detail = JSON.stringify({ type: "push-token", token: pushToken.current, platform: Platform.OS });
    webRef.current?.injectJavaScript(`window.dispatchEvent(new CustomEvent("ep-native",{detail:${detail}}));true;`);
  }, []);

  // Messages du site (components/AppBridge.tsx).
  const onMessage = useCallback(
    async (e: WebViewMessageEvent) => {
      let msg: { type?: string; path?: string; html?: string } = {};
      try {
        msg = JSON.parse(e.nativeEvent.data);
      } catch {
        return;
      }
      if (msg.type === "print" && msg.html) {
        // Impression du téléphone (une vue web ignore « window.print() »).
        Print.printAsync({ html: msg.html }).catch(() => {});
        return;
      }
      if (msg.type !== "ready") return;
      // Autorisation des notifications demandée une fois, quand la personne est
      // dans son espace (pas sur la page de connexion).
      if (!pushToken.current && !askedPush.current && /^\/(patient|dashboard)/.test(msg.path ?? "")) {
        askedPush.current = true;
        pushToken.current = await getPushToken();
      }
      sendTokenToPage();
    },
    [sendTokenToPage],
  );

  // Liens hors du site (Stripe, Google, documentation…) : navigateur du téléphone.
  const onShouldStart = useCallback((req: WebViewNavigation & { isTopFrame?: boolean }) => {
    if (req.isTopFrame === false) return true;
    if (opensInApp(req.url)) return true;
    if (/^(mailto|tel|sms):/.test(req.url)) Linking.openURL(req.url).catch(() => {});
    else WebBrowser.openBrowserAsync(req.url).catch(() => {});
    return false;
  }, []);

  // Le téléphone a fermé la page pour libérer de la mémoire (appli restée
  // longtemps en arrière-plan) : sans rechargement, l'écran resterait blanc.
  const reload = useCallback(() => webRef.current?.reload(), []);
  // Android : la vue web fermée par le téléphone ne peut pas être rechargée,
  // il en faut une neuve.
  const [viewKey, setViewKey] = useState(0);

  const retry = useCallback(() => {
    failed.current = false;
    setOffline(false);
    webRef.current?.reload();
  }, []);

  const blue = opening && !offline;

  return (
    // En haut, l'appli laisse toujours la place de l'heure et de la batterie :
    // aucune page, même en défilant, ne passe dessous. En bas, sur iPhone, le
    // site s'en charge (sa barre d'onglets va jusqu'au bord).
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: Platform.OS === "android" ? insets.bottom : 0 }]}>
      {!launching && <StatusBar style={blue ? "light" : "dark"} />}
      {/* Écran d'ouverture (bleu en haut, vert en bas) : la couleur va jusqu'aux bords. */}
      {blue && <View style={[styles.strip, { top: 0, height: insets.top, backgroundColor: "#1c398e" }]} />}
      {blue && Platform.OS === "android" && <View style={[styles.strip, { bottom: 0, height: insets.bottom, backgroundColor: "#004f3b" }]} />}
      <WebView
        key={viewKey}
        ref={webRef}
        source={{ uri: url }}
        applicationNameForUserAgent={USER_AGENT}
        onMessage={onMessage}
        onShouldStartLoadWithRequest={onShouldStart}
        onOpenWindow={(e: { nativeEvent: { targetUrl: string } }) => {
          const target = e.nativeEvent.targetUrl;
          if (opensInApp(target)) open(target);
          else WebBrowser.openBrowserAsync(target).catch(() => {});
        }}
        onNavigationStateChange={(s: WebViewNavigation) => {
          setCanGoBack(s.canGoBack);
          setOpening(isOpeningPage(s.url));
        }}
        // La page de passage « Connexion en cours » reste cachée derrière l'ouverture.
        onLoadEnd={(e) => {
          if (!isPassingPage(e.nativeEvent.url)) setPageReady(true);
        }}
        onContentProcessDidTerminate={reload}
        onRenderProcessGone={() => setViewKey((k) => k + 1)}
        onError={() => {
          failed.current = true;
          setOffline(true);
        }}
        // Session (Clerk) conservée entre deux ouvertures de l'appli.
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        domStorageEnabled
        javaScriptEnabled
        // Vidéos d'exercices lues dans la page, sans plein écran forcé.
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo
        // Taille du texte du système : les écrans sont dessinés à 100 %.
        textZoom={100}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        pullToRefreshEnabled
        allowsBackForwardNavigationGestures
        setSupportMultipleWindows={false}
        // Envoi de photos / vidéos (exercices filmés par le kiné).
        mediaCapturePermissionGrantType="prompt"
        style={styles.web}
      />
      {offline && <OfflineScreen onRetry={retry} />}
      {launching && <Opening ready={pageReady || offline} onShown={hideLaunchImage} onDone={launched} />}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Shell />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f7fb" },
  strip: { position: "absolute", left: 0, right: 0 },
  web: { flex: 1, backgroundColor: "#f5f7fb" },
});
