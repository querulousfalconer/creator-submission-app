export type SubmissionStatus = 'pending' | 'approved' | 'rejected';

export type Campaign = {
  id: string;
  brand: string;
  payoutPerVideo: string;
  deadline: string;
  brief: string;
  exampleVideos: { title: string; url: string }[];
};

export type Submission = {
  id: string;
  campaignId: string;
  campaignBrand: string;
  videoUrl: string; 
  status: SubmissionStatus;
};
