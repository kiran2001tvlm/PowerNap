import { Audio } from 'expo-av';
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";


const soundRef = useRef(null);
async function play(soundAsset) {
if (soundRef.current) await soundRef.current.unloadAsync();
const { sound } = await Audio.Sound.createAsync(soundAsset, { isLooping: true, volume: 0.5 });
soundRef.current = sound;
await sound.playAsync();
}
useEffect(() => () => { soundRef.current?.unloadAsync(); }, []);

export default function NapScreen({ navigation }) {
  const [timeLeft, setTimeLeft] = useState(20);

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{timeLeft}:00</Text>
      <View style={styles.controls}>
        <Button title="Pause" onPress={() => {}} />
        <Button title="Stop" onPress={() => navigation.navigate("MoodCheck")} />
        <Button title="Extend" onPress={() => setTimeLeft(timeLeft + 5)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  timer: { fontSize: 48, marginBottom: 40 },
  controls: { flexDirection: "row", justifyContent: "space-between", width: "70%" },
});

