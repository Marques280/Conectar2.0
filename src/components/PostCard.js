
import React from 'react';

import {
  Card,
  Text,
  IconButton,
  Chip,
} from 'react-native-paper';

import { StyleSheet, View } from 'react-native';

export default function PostCard({
  post,
  isSaved,
  onToggleSave,
}) {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <View style={styles.topRow}>
          <Chip
            compact
            style={styles.category}
            textStyle={styles.categoryText}
          >
            PUBLICAÇÃO
          </Chip>

          <IconButton
            icon={isSaved ? 'star' : 'star-outline'}
            iconColor={isSaved ? '#F5A623' : '#8493A8'}
            size={25}
            onPress={onToggleSave}
            accessibilityLabel={
              isSaved
                ? 'Remover dos favoritos'
                : 'Adicionar aos favoritos'
            }
          />
        </View>

        <Text
          variant="titleMedium"
          style={styles.title}
        >
          {post.title}
        </Text>

        <Text
          variant="bodyMedium"
          style={styles.body}
        >
          {post.body}
        </Text>

        <View style={styles.footer}>
          <View style={styles.author}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>C</Text>
            </View>

            <Text variant="labelMedium" style={styles.authorName}>
              Comunidade Connecta
            </Text>
          </View>

          <Text variant="labelSmall" style={styles.postId}>
            #{post.id}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 15,
    elevation: 2,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  category: {
    backgroundColor: '#EAF1FF',
    borderRadius: 8,
  },

  categoryText: {
    color: '#3978F6',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  title: {
    color: '#172B4D',
    fontWeight: '800',
    lineHeight: 24,
    marginBottom: 9,
    textTransform: 'capitalize',
  },

  body: {
    color: '#60728A',
    lineHeight: 22,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EDF1F7',
    marginTop: 18,
    paddingTop: 13,
  },

  author: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: '#635BDB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  authorName: {
    color: '#60728A',
    marginLeft: 8,
  },

  postId: {
    color: '#8493A8',
  },
});
