// Sample data for testing and demonstration purposes

import { JournalEntry, ContentItem, ReferenceVideo } from '@/types';

export const sampleJournalEntries: JournalEntry[] = [
  {
    id: '1',
    date: '2025-10-12',
    output: 'Filmed 3 new clips for the Nothing Phone 3 review. Tested both raw and cinematic edit styles with darker lighting.',
    teamThoughts: 'The darker lighting direction approved by Ritwik creates more dramatic contrast. Team agrees it aligns better with our ambient aesthetic.',
    teamMemberNotes: [
      {
        name: 'Ritwik',
        note: 'The darker lighting is perfect for our aesthetic. Let\'s push this direction further - maybe try shooting at 4AM for even more dramatic shadows.'
      },
      {
        name: 'Nij',
        note: 'Love the cinematic feel, but we need to balance it with TikTok\'s fast-paced requirements. Maybe quick cuts in the first 3 seconds?'
      }
    ],
    vision: 'Film a product review at 3AM under LED lighting only. Create a "tech ASMR" series with minimal talking, just ambient sounds and visuals.',
    nextSteps: 'Finish Nothing Phone 3 edit tomorrow. Prep for Galaxy Z Fold 6 unboxing with new lighting setup. Test TikTok vs Instagram engagement rates.',
    createdAt: '2025-10-12T10:30:00Z',
  },
  {
    id: '2',
    date: '2025-10-11',
    output: 'Completed 2 edits for Instagram Reels. Analyzed last week\'s performance data - shorter videos (under 30s) performing 40% better.',
    teamThoughts: 'Nij pointed out that our cinematic style needs faster pacing for TikTok. Considering separate edit styles per platform.',
    teamMemberNotes: [
      {
        name: 'Ritwik',
        note: 'The performance data is clear - we need to adapt. But let\'s keep our signature style for YouTube and use the quick cuts only for TikTok.'
      },
      {
        name: 'Nij',
        note: 'Exactly! We can maintain quality while being platform-specific. Quick cuts for TikTok, cinematic for YouTube, balanced for Instagram.'
      }
    ],
    vision: 'Create a "Hardware Nation Vault" series showing unreleased products in atmospheric conditions. Partner with brands for exclusive pre-launch content.',
    nextSteps: 'A/B test quick-cut vs slow-mo styles. Schedule call with product partners for Q4 roadmap.',
    createdAt: '2025-10-11T14:15:00Z',
  },
  {
    id: '3',
    date: '2025-10-10',
    output: 'Posted 4 videos across platforms. TikTok video hit 50K views in 24 hours - best performance yet.',
    teamThoughts: 'Gabe noticed the hook in the first 3 seconds made all the difference. We need to prioritize opening shots more.',
    teamMemberNotes: [
      {
        name: 'Ritwik',
        note: '50K views in 24 hours is insane! The opening shot of the Nothing Phone 3 in that dark room really hooked people.'
      },
      {
        name: 'Nij',
        note: 'We need to document this hook formula immediately. The product reveal in the first 3 seconds is the key.'
      },
      {
        name: 'Gabe',
        note: 'The suspense building with just the product silhouette before the reveal - that\'s what made people stay.'
      }
    ],
    vision: 'Launch a "Tech at Night" series. All content filmed after dark with city lights or studio LED setups. Make hardware look like art.',
    nextSteps: 'Analyze the successful video hook formula. Create a hook template library for the team.',
    createdAt: '2025-10-10T16:45:00Z',
  },
];

export const sampleContentItems: ContentItem[] = [
  {
    id: '1',
    platform: 'TikTok',
    productName: 'Nothing Phone 3 Unboxing',
    status: 'editing',
    progressNote: 'Color grading in final stages, testing raw vs cinematic edit styles',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      completionRate: 0,
    },
    createdAt: '2025-10-12T09:00:00Z',
  },
  {
    id: '2',
    platform: 'Instagram',
    productName: 'iPhone 16 Pro Camera Test',
    status: 'posted',
    progressNote: 'Successfully posted, performing above average',
    metrics: {
      views: 125000,
      likes: 8400,
      comments: 342,
      completionRate: 68,
    },
    postUrl: 'https://instagram.com/p/example',
    createdAt: '2025-10-08T12:00:00Z',
  },
  {
    id: '3',
    platform: 'YouTube',
    productName: 'Galaxy Z Fold 6 Review',
    status: 'filmed',
    progressNote: 'Waiting for new lighting equipment to arrive, B-roll footage complete',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      completionRate: 0,
    },
    createdAt: '2025-10-11T14:30:00Z',
  },
  {
    id: '4',
    platform: 'TikTok',
    productName: 'Pixel 9 Pro First Look',
    status: 'posted',
    progressNote: 'Posted 3 days ago, strong engagement in first 24 hours',
    metrics: {
      views: 89000,
      likes: 5200,
      comments: 187,
      completionRate: 72,
    },
    postUrl: 'https://tiktok.com/@example',
    createdAt: '2025-10-09T10:00:00Z',
  },
  {
    id: '5',
    platform: 'Instagram',
    productName: 'MacBook Pro M4 Unboxing',
    status: 'scripted',
    progressNote: 'Received MacBook Pro M4, script approved by team, ready for filming',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      completionRate: 0,
    },
    createdAt: '2025-10-12T08:00:00Z',
  },
  {
    id: '6',
    platform: 'TikTok',
    productName: 'Tech Desk Setup Tour',
    status: 'idea',
    progressNote: 'Concept development, researching trending desk setup styles',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      completionRate: 0,
    },
    createdAt: '2025-10-12T11:00:00Z',
  },
];

export const sampleReferenceVideos: ReferenceVideo[] = [
  {
    id: '1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    creator: 'Marques Brownlee',
    handle: 'mkbhd',
    productTopic: 'iPhone 15 Pro Max Camera Test',
    platform: 'YouTube',
    views: 2500000,
    likes: 125000,
    uploadedDate: '2025-09-25',
    notes: 'Exceptional lighting and color grading. Notice how he uses natural light transitions.',
  },
  {
    id: '2',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80',
    creator: 'Dave2D',
    handle: 'dave2d',
    productTopic: 'MacBook Pro M3 Review',
    platform: 'TikTok',
    views: 450000,
    likes: 32000,
    uploadedDate: '2025-10-01',
    notes: 'Clean minimal aesthetic. Fast-paced editing keeps attention. Hook in first 2 seconds is perfect.',
  },
  {
    id: '3',
    thumbnailUrl: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&q=80',
    creator: 'Unbox Therapy',
    handle: 'unboxtherapy',
    productTopic: 'Nothing Phone 2 Glyph Interface',
    platform: 'Instagram',
    views: 890000,
    likes: 67000,
    uploadedDate: '2025-09-28',
    notes: 'Great use of dark background to highlight LED features. Slow-mo captures product details beautifully.',
  },
  {
    id: '4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&q=80',
    creator: 'Mrwhosetheboss',
    handle: 'mrwhosetheboss',
    productTopic: 'Best Smartphones of 2025',
    platform: 'YouTube',
    views: 3200000,
    likes: 185000,
    uploadedDate: '2025-10-05',
    notes: 'Cinematic b-roll. Color palette matches our brand direction. Study the pacing and music choices.',
  },
];

// Utility function to load sample data
export function loadSampleData() {
  if (typeof window === 'undefined') return;

  const hasData = localStorage.getItem('hn_journal_entries');
  
  if (!hasData) {
    localStorage.setItem('hn_journal_entries', JSON.stringify(sampleJournalEntries));
    localStorage.setItem('hn_content_items', JSON.stringify(sampleContentItems));
    localStorage.setItem('hn_reference_videos', JSON.stringify(sampleReferenceVideos));
    console.log('Sample data loaded successfully!');
  }
}

