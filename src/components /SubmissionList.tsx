import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Submission, SubmissionStatus } from '../types';

type Props = {
  submissions: Submission[];
  onOpenUrl: (url: string) => void;
};

const statusColorMap: Record<SubmissionStatus, string> = {
  pending: '#b7791f',
  approved: '#166534',
  rejected: '#991b1b',
};

export function SubmissionList({ submissions, onOpenUrl }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>4) Submission Status</Text>
      {submissions.map((submission) => (
        <View key={submission.id} style={styles.card}>
          <Text style={styles.brand}>{submission.campaignBrand}</Text>
          <Pressable onPress={() => onOpenUrl(submission.videoUrl)}>
            <Text style={styles.videoUrl}>{submission.videoUrl}</Text>
          </Pressable>
          <Text style={[styles.status, { color: statusColorMap[submission.status] }]}>
            Status: {submission.status.toUpperCase()}
          </Text>
        </View>
      ))}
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
  brand: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  videoUrl: {
    color: '#2563eb',
    textDecorationLine: 'underline',
    fontSize: 13,
  },
  status: {
    fontWeight: '700',
    fontSize: 13,
  },
});
