import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Image, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";

/** Bleu de l'ouverture : le même que l'image de lancement (app.json) et que
 *  components/PatientAppOpening.tsx côté site. */
export const OPENING_BLUE = "#0f2a5c";

const MIN_MS = 1300;
const FADE_MS = 400;
/** Page qui n'arrive jamais : on montre quand même l'appli. */
const MAX_MS = 15000;

/**
 * Ouverture de l'appli (Philippe, 01/01/2027 : « commencer directement par
 * l'écran bleu et les lettres qui apparaissent »). L'image de lancement du
 * téléphone est un bleu uni ; cet écran, du même bleu, prend sa place, fait
 * apparaître le logo et le nom pendant que la page se charge derrière, puis
 * s'efface quand elle est prête (`ready`).
 */
export function Opening({ ready, onShown, onDone }: { ready: boolean; onShown: () => void; onDone: () => void }) {
  const [appear] = useState(() => new Animated.Value(0));
  const [fade] = useState(() => new Animated.Value(1));
  const [minDone, setMinDone] = useState(false);
  const [expired, setExpired] = useState(false);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const min = setTimeout(() => setMinDone(true), MIN_MS);
    const max = setTimeout(() => setExpired(true), MAX_MS);
    Animated.timing(appear, { toValue: 1, duration: 600, delay: 100, easing: Easing.bezier(0.2, 0.8, 0.2, 1), useNativeDriver: true }).start();
    return () => {
      clearTimeout(min);
      clearTimeout(max);
    };
  }, [appear]);

  const leave = (ready && minDone) || expired;
  useEffect(() => {
    if (!leave) return;
    const anim = Animated.timing(fade, { toValue: 0, duration: FADE_MS, useNativeDriver: true });
    anim.start(({ finished }) => finished && done.current());
    return () => anim.stop();
  }, [leave, fade]);

  const scale = appear.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1] });
  return (
    <Animated.View style={[styles.page, { opacity: fade }]} pointerEvents={leave ? "none" : "auto"} onLayout={onShown}>
      <StatusBar style="light" />
      <Animated.View style={{ opacity: appear, transform: [{ scale }] }}>
        <View style={styles.row} accessible accessibilityLabel="EasyPhysio">
          <Image source={require("../assets/opening-mark.png")} style={styles.mark} fadeDuration={0} />
          <Image source={require("../assets/opening-name.png")} style={styles.name} fadeDuration={0} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  page: { ...StyleSheet.absoluteFill, backgroundColor: OPENING_BLUE, alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center" },
  mark: { width: 52, height: 52, marginRight: 12 },
  // « EasyPhysio » en Plus Jakarta Sans, dessiné à l'avance (559 × 106 px, 3x) :
  // pas de police à charger. 2 px plus bas : le « y » descend sous la ligne.
  name: { width: 559 / 3, height: 106 / 3, marginTop: 4 },
});
