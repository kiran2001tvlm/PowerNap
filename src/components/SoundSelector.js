import { Picker, StyleSheet, Text, View } from "react-native";

export default function SoundSelector({ selected, onChange }) {
  return (
    <View style={styles.container}>
      <Text>Background Sound:</Text>
      <Picker selectedValue={selected} onValueChange={onChange}>
        <Picker.Item label="Rain" value="rain" />
        <Picker.Item label="Waves" value="waves" />
        <Picker.Item label="White Noise" value="noise" />
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
});
