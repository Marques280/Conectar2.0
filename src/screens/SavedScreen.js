
import React, { useCallback, useState } from 'react';

import {
  View,
  FlatList,
  StyleSheet,
} from 'react-native';

import {
  Text,
  ActivityIndicator,
  Button,
} from 'react-native-paper';

import { useFocusEffect } from '@react-navigation/native';

import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';

import {
  getSavedIds,
  saveSavedIds,
} from '../storage/storage';

export default function SavedScreen() {
  const [posts, setPosts] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSavedPosts = useCallback(async () => {
    setLoading(true);

    try {
      const [data, ids] = await Promise.all([
        getPosts(),
        getSavedIds(),
      ]);

      setPosts(data);
      setSavedIds(ids);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSavedPosts();
    }, [loadSavedPosts])
  );

  async function toggleSave(postId) {
    const updatedIds = savedIds.filter((id) => id !== postId);

    setSavedIds(updatedIds);
    await saveSavedIds(updatedIds);
  }

  const savedPosts = posts.filter((post) =>
    savedIds.includes(post.id)
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating color="#3978F6" size="large" />
        <Text style={styles.loadingText}>
          Carregando favoritos...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>
          Publicações salvas
        </Text>

        <Text variant="bodyMedium" style={styles.subtitle}>
          Seus conteúdos favoritos em um só lugar.
        </Text>

        <Text variant="labelLarge" style={styles.counter}>
          {savedPosts.length} publicação(ões) salva(s)
        </Text>
      </View>

      <FlatList
        data={savedPosts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            isSaved={true}
            onToggleSave={() => toggleSave(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>☆</Text>

            <Text variant="titleMedium" style={styles.emptyTitle}>
              Nenhum favorito ainda
            </Text>

            <Text variant="bodyMedium" style={styles.emptyText}>
              Explore as publicações e toque na estrela para
              guardar seus conteúdos favoritos.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5FB',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 45,
    paddingHorizontal: 22,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8F2',
  },

  title: {
    color: '#172B4D',
    fontWeight: '800',
  },

  subtitle: {
    color: '#8493A8',
    marginTop: 6,
  },

  counter: {
    color: '#3978F6',
    marginTop: 18,
  },

  list: {
    padding: 18,
    flexGrow: 1,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5FB',
  },

  loadingText: {
    marginTop: 12,
    color: '#60728A',
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingTop: 65,
  },

  emptyIcon: {
    fontSize: 65,
    color: '#3978F6',
  },

  emptyTitle: {
    color: '#172B4D',
    fontWeight: '800',
    marginTop: 15,
  },

  emptyText: {
    color: '#8493A8',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 8,
  },
});
