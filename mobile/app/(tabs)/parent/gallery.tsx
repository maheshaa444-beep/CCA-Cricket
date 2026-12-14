import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Card } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'

export default function GalleryScreen() {
  const { data: galleries } = useQuery({
    queryKey: ['galleries'],
    queryFn: api.getGalleries,
  })

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>Gallery</Text>

      {galleries && galleries.length > 0 ? (
        <View style={styles.gridContainer}>
          {galleries.map((gallery) => (
            <TouchableOpacity
              key={gallery.id}
              style={styles.galleryItem}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: gallery.imageUrl }}
                style={styles.galleryImage}
                resizeMode="cover"
              />
              <View style={styles.galleryOverlay}>
                <Text
                  style={[
                    Typography.body,
                    { color: Colors.white, fontSize: 12 },
                  ]}
                >
                  {gallery.title}
                </Text>
                <Text
                  style={[
                    Typography.body,
                    { color: Colors.white, opacity: 0.7, fontSize: 11 },
                  ]}
                >
                  {gallery.date}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🖼️</Text>
            <Text
              style={[
                Typography.h2,
                {
                  textAlign: 'center',
                  marginTop: Spacing.md,
                  marginBottom: Spacing.xs,
                },
              ]}
            >
              No Photos Yet
            </Text>
            <Text
              style={[
                Typography.body,
                { color: Colors.grey, textAlign: 'center' },
              ]}
            >
              Gallery images will appear here
            </Text>
          </View>
        </Card>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl + 84,
    gap: Spacing.md,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  galleryItem: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  galleryImage: {
    flex: 1,
  },
  galleryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  emptyCard: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 36,
  },
})
