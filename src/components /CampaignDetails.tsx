import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Campaign } from '../types';

type Props = {
  selectedCampaign: Campaign | null;
  onOpenUrl: (url: string) => void;
};

export function CampaignDetails({ selectedCampaign, onOpenUrl }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>2) Campaign Brief + Examples</Text>
      {!selectedCampaign ? (
        <Text style={styles.placeholder}>Tap a campaign above to view details.</Text>
      ) : (
        <View style={styles.card}>
          <Text style={styles.brand}>{selectedCampaign.brand}</Text>
          <Text style={styles.brief}>{selectedCampaign.brief}</Text>
          <Text style={styles.exampleHeader}>Example videos to replicate:</Text>
          {selectedCampaign.exampleVideos.map((video) => (
            <Pressable key={video.url} style={styles.linkPill} onPress={() => onOpenUrl(video.url)}>
              <Text style={styles.linkText}>{video.title}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  placeholder: {
    color: '#6b7280',
    fontStyle: 'italic',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  brand: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  brief: {
    color: '#1f2937',
    fontSize: 14,
    lineHeight: 20,
  },
  exampleHeader: {
    marginTop: 2,
    fontWeight: '600',
    color: '#111827',
  },
  linkPill: {
    backgroundColor: '#e0e7ff',
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  linkText: {
    color: '#3730a3',
    fontWeight: '600',
  },
});
