import React from 'react'
import { View, StyleSheet, Dimensions } from 'react-native'
import Svg, { Line, G } from 'react-native-svg'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')

const LINE_COUNT = 12
const LINE_LENGTH = 120
const LINE_GAP = 40

export const PitchBackground = () => {
  return (
    <View style={styles.container}>
      <Svg style={styles.svg} width="100%" height={SCREEN_HEIGHT}>
        <G>
          {Array.from({ length: LINE_COUNT }).map((_, i) => {
            const yPos = -LINE_LENGTH + i * (LINE_LENGTH + LINE_GAP)
            return (
              <Line
                key={i}
                x1="50%"
                y1={yPos}
                x2="50%"
                y2={yPos + LINE_LENGTH}
                stroke="#FFFFFF33"
                strokeWidth={2}
                strokeLinecap="round"
              />
            )
          })}
        </G>
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
})
