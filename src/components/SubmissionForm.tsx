import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Campaign } from '../types';

type Props = {
  selectedCampaign: Campaign | null;
  videoUrlInput: string;
  onChangeVideoUrlInput: (value: string) => void;
  onSubmit: () => void;
};

export function SubmissionForm({
  selectedCampaign,
  videoUrlInput,
  onChangeVideoUrlInput,
  onSubmit,
}: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>3) Submit Video URL</Text>
      <TextInput
        style={styles.input}
        placeholder="Paste TikTok or Instagram URL"
        placeholderTextColor="#6b7280"
        autoCapitalize="none"
        autoCorrect={false}
        value={videoUrlInput}
        onChangeText={onChangeVideoUrlInput}
      />
      <Pressable
        style={[
          styles.submitButton,
          (!selectedCampaign || !videoUrlInput.trim()) && styles.submitButtonDisabled,
        ]}
        disabled={!selectedCampaign || !videoUrlInput.trim()}
        onPress={onSubmit}
      >
        <Text style={styles.submitButtonText}>
          {selectedCampaign ? `Submit to ${selectedCampaign.brand}` : 'Select a campaign first'}
        </Text>
      </Pressable>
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
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  submitButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
