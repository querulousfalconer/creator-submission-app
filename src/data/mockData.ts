import { Campaign, Submission } from '../types';

export const campaigns: Campaign[] = [
  {
    id: 'c1',
    brand: 'Bloom Sparkling Water',
    payoutPerVideo: '$180',
    deadline: 'May 10, 2026',
    brief:
      'Create a 20-30 second lifestyle video showing Bloom as part of your daily routine. Keep it upbeat, include a clear product shot in first 5 seconds, and end with your honest reaction.',
    exampleVideos: [
      { title: 'Morning reset routine', url: 'https://www.tiktok.com/@creator/video/1111111111' },
      { title: 'Gym bag essentials edit', url: 'https://www.instagram.com/reel/CAMPLE1/' },
    ],
  },
  {
    id: 'c2',
    brand: 'Luma Skin',
    payoutPerVideo: '$250',
    deadline: 'May 18, 2026',
    brief:
      'Show a night skincare routine with focus on texture and before/after glow. Use natural light if possible and mention your top 2 favorite results from using Luma Skin for one week.',
    exampleVideos: [{ title: 'Night routine with voiceover', url: 'https://www.tiktok.com/@creator/video/2222222222' }],
  },
  {
    id: 'c3',
    brand: 'Vibe Wireless Earbuds',
    payoutPerVideo: '$220',
    deadline: 'May 25, 2026',
    brief:
      'Film an on-the-go day where audio quality matters: commute, workout, and cafe moments. Highlight comfort, quick pairing, and noise cancellation in real scenes.',
    exampleVideos: [
      { title: 'Commute transitions + captions', url: 'https://www.instagram.com/reel/CAMPLE3/' },
      { title: 'Workout test + reaction', url: 'https://www.tiktok.com/@creator/video/3333333333' },
    ],
  },
];

export const initialSubmissions: Submission[] = [
  {
    id: 's1',
    campaignId: 'c1',
    campaignBrand: 'Bloom Sparkling Water',
    videoUrl: 'https://www.tiktok.com/@you/video/987654321',
    status: 'pending',
  },
  {
    id: 's2',
    campaignId: 'c2',
    campaignBrand: 'Luma Skin',
    videoUrl: 'https://www.instagram.com/reel/CREATORXYZ/',
    status: 'approved',
  },
  {
    id: 's3',
    campaignId: 'c3',
    campaignBrand: 'Vibe Wireless Earbuds',
    videoUrl: 'https://www.tiktok.com/@you/video/123459876',
    status: 'rejected',
  },
];
