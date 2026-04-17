import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, 

  View,
} from 'react-native';
import { CampaignDetails } from './src/components/CampaignDetails';
import { CampaignList } from './src/components/CampaignList';
import { SubmissionForm } from './src/components/SubmissionForm';
import { SubmissionList } from './src/components/SubmissionList';
import { campaigns, initialSubmissions } from './src/data/mockData';
import { Submission } from './src/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'submissions'>('campaigns');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions);

  const selectedCampaign = useMemo(
    () => campaigns.find((campaign) => campaign.id === selectedCampaignId) ?? null,
    [selectedCampaignId]
  );

  const handleOpenUrl = async (url: string) => {
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      Alert.alert('Unable to open link', 'Please copy this URL and open it in your browser.');
      return;
    }
    await Linking.openURL(url);
  };

  const isValidCreatorUrl = (url: string) => {
    const normalized = url.trim().toLowerCase();
    const isTikTok = normalized.includes('tiktok.com');
    const isInstagram = normalized.includes('instagram.com');
    return (isTikTok || isInstagram) && normalized.startsWith('http');
  };

  const handleSubmitVideo = () => {
    if (!selectedCampaign) {
      return;
    }
    if (!isValidCreatorUrl(videoUrlInput)) {
      Alert.alert(
        'Invalid URL',
        'Enter a valid TikTok or Instagram link, including https://.'
      );
      return;
    }

    const nextSubmission: Submission = {
      id: `s-${Date.now()}`,
      campaignId: selectedCampaign.id,
      campaignBrand: selectedCampaign.brand,
      videoUrl: videoUrlInput.trim(),
      status: 'pending',
    };

    setSubmissions((prev) => [nextSubmission, ...prev]);
    setVideoUrlInput('');
    setActiveTab('submissions');
    Alert.alert('Submitted', 'Your video was sent for review. Status: pending.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Creator Campaign Hub</Text>
        <Text style={styles.subtitle}>Submit short-form videos to active campaigns</Text>

        <View style={styles.tabRow}>
          <Pressable
            style={[styles.tabButton, activeTab === 'campaigns' && styles.tabButtonActive]}
            onPress={() => setActiveTab('campaigns')}
          >
            <Text style={[styles.tabButtonText, activeTab === 'campaigns' && styles.tabButtonTextActive]}>
              Campaigns
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tabButton, activeTab === 'submissions' && styles.tabButtonActive]}
            onPress={() => setActiveTab('submissions')}
          >
            <Text style={[styles.tabButtonText, activeTab === 'submissions' && styles.tabButtonTextActive]}>
              Submissions
            </Text>
          </Pressable>
        </View>

        {activeTab === 'campaigns' ? (
          <>
            <CampaignList
              campaigns={campaigns}
              selectedCampaignId={selectedCampaignId}
              onSelectCampaign={setSelectedCampaignId}
            />
            <CampaignDetails selectedCampaign={selectedCampaign} onOpenUrl={(url) => void handleOpenUrl(url)} />
            <SubmissionForm
              selectedCampaign={selectedCampaign}
              videoUrlInput={videoUrlInput}
              onChangeVideoUrlInput={setVideoUrlInput}
              onSubmit={handleSubmitVideo}
            />
          </>
        ) : (
          <SubmissionList submissions={submissions} onOpenUrl={(url) => void handleOpenUrl(url)} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 10,
    gap: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 10,
  },
  tabButton: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#1d4ed8',
  },
  tabButtonText: {
    color: '#111827',
    fontWeight: '700',
  },
  tabButtonTextActive: {
    color: '#ffffff',
  },
});
