import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useEffect, useState } from 'react';

export default function App() {
  const [activeColor, setActiveColor] = useState("red");

  useEffect(() => {
    const sequence = ["red", "green", "yellow"];
    let index = 0;
    
    const interval = setInterval(() => {
      setActiveColor(sequence[index]);
      index = (index + 1) % sequence.length;
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.item1}>
          <View style={styles.semaf1}>
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "red" ? "red" : "#660000" }
            ]} />
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "yellow" ? "yellow" : "#666600" }
            ]} />
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "green" ? "green" : "#003300" }
            ]} />
          </View>
        </View>

        <View style={styles.item2}>
          <View style={styles.semaf2}>
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "red" ? "red" : "#660000" }
            ]} />
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "yellow" ? "yellow" : "#666600" }
            ]} />
            <View style={[
              styles.luz,
              { backgroundColor: activeColor === "green" ? "green" : "#003300" }
            ]} />
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    top: StatusBar.currentHeight,
    flex: 1,
  },
  item1: {
    flex: 1,
    backgroundColor: '#ff99ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  item2: {
    flex: 1,
    backgroundColor: '#99ff99',
    alignItems: 'center',
    justifyContent: 'center',
  },
  semaf1: {
    backgroundColor: 'black',
    height: 300,
    width: 150,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  semaf2: {
    backgroundColor: 'black',
    height: 150,
    width: 300,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: 20,
  },
  luz: {
    margin: 5,
    width: 80,
    height: 80,
    borderRadius: 50,
  },
});
