import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Campaign } from '../types';

type Props = {
  campaigns: Campaign[];
  selectedCampaignId: string | null;
  onSelectCampaign: (campaignId: string) => void;
};

export function CampaignList({ campaigns, selectedCampaignId, onSelectCampaign }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>1) Active Campaigns</Text>
      {campaigns.map((campaign) => {
        const selected = selectedCampaignId === campaign.id;
        return (
          <Pressable
            key={campaign.id}
            style={[styles.card, selected && styles.cardSelected]}
            onPress={() => onSelectCampaign(campaign.id)}
          >
            <Text style={styles.brand}>{campaign.brand}</Text>
            <Text style={styles.meta}>Payout per video: {campaign.payoutPerVideo}</Text>
            <Text style={styles.meta}>Deadline: {campaign.deadline}</Text>
          </Pressable>
        );
      })}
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
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  cardSelected: {
    borderColor: '#4f46e5',
    backgroundColor: '#eef2ff',
  },
  brand: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  meta: {
    color: '#374151',
    fontSize: 14,
  },
});
