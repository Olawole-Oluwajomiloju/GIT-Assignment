import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const FULL_NAME = 'Olawole Oluwajomiloju';

export default function HomeScreen() {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const cursorOpacity = useRef(new Animated.Value(1)).current;

  // Typewriter effect
  useEffect(() => {
    if (index < FULL_NAME.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + FULL_NAME.charAt(index));
        setIndex(index + 1);
      }, 80); // 80 ms per character
      return () => clearTimeout(timer);
    }
  }, [index]);

  // Blinking cursor
  useEffect(() => {
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(cursorOpacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(cursorOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    blink.start();
    return () => blink.stop();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={styles.nameText}>{displayedText}</Text>
        <Animated.Text style={[styles.cursor, { opacity: cursorOpacity }]}>
          |
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'orange',
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  cursor: {
    fontSize: 28,
    color: '#fff',
    marginLeft: 2,
  },
});