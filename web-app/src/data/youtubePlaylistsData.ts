export interface CuratedPlaylistVideo {
  index: number;
  videoId: string;
  title: string;
  duration: string;
  section: string;
}

export interface CuratedYoutubePlaylist {
  key: string; // e.g. 'playlist:ai-for-everyone'
  playlistId: string;
  title: string;
  shortLabel: string;
  channelName: string;
  category: string;
  description: string;
  url: string;
  videos: CuratedPlaylistVideo[];
}

export const CURATED_YOUTUBE_PLAYLISTS: CuratedYoutubePlaylist[] = [
  {
    key: 'playlist:ai-for-everyone',
    playlistId: 'PLGlnBdv9N1PBo-J8UNHVcGkC1H17tD8Tz',
    title: 'AI For Everyone (Coursera)',
    shortLabel: 'AI For Everyone (35 bài)',
    channelName: 'AI For Everyone · Andrew Ng (Coursera)',
    category: 'Khóa học AI',
    description:
      'Khóa học AI For Everyone kinh điển của Andrew Ng (4 tuần · 35 bài giảng): thuật ngữ AI, Machine Learning, Deep Learning, quy trình dự án AI, chiến lược chuyển đổi AI và tác động xã hội.',
    url: 'https://www.youtube.com/playlist?list=PLGlnBdv9N1PBo-J8UNHVcGkC1H17tD8Tz',
    videos: [
      // Week 1 (9 videos)
      { index: 1, videoId: 'ITH_yHzy_Ag', title: 'Week 1 - Video 1 - Introduction', duration: '7:41', section: 'Week 1' },
      { index: 2, videoId: 'Ch31O_t8OOw', title: 'Week 1 - Video 2 - Machine Learning', duration: '6:06', section: 'Week 1' },
      { index: 3, videoId: 'wQiX5_dzRvo', title: 'Week 1 - Video 3 - What is data?', duration: '11:07', section: 'Week 1' },
      { index: 4, videoId: 'Syk2yPN4rUc', title: 'Week 1 - Video 4 - The terminology of AI', duration: '9:53', section: 'Week 1' },
      { index: 5, videoId: 'nc1oz6gsg80', title: 'Week 1 - Video 5 - What makes an AI company?', duration: '7:24', section: 'Week 1' },
      { index: 6, videoId: 'Dc9adxIUCSo', title: 'Week 1 - Video 6 - What machine learning can and cannot do', duration: '7:50', section: 'Week 1' },
      { index: 7, videoId: 'drndXjw07ks', title: 'Week 1 - Video 7 - More examples of what machine learning can and cannot do', duration: '8:05', section: 'Week 1' },
      { index: 8, videoId: 'ikvgea3HRLE', title: 'Week 1 - Video 8 - Non-technical explanation of deep learning (Part 1, optional)', duration: '7:06', section: 'Week 1' },
      { index: 9, videoId: 'Z8HXukjjNLY', title: 'Week 1 - Video 9 - Non-technical explanation of deep learning (Part 2, optional)', duration: '3:49', section: 'Week 1' },

      // Week 2 (8 videos)
      { index: 10, videoId: '1Xpm5MTBbKs', title: 'Week 2 - Video 1 - Introduction', duration: '1:33', section: 'Week 2' },
      { index: 11, videoId: 'rp9mIK-yTm0', title: 'Week 2 - Video 2 - Workflow of a machine learning project', duration: '6:55', section: 'Week 2' },
      { index: 12, videoId: 'I3JayII3VxI', title: 'Week 2 - Video 3 - Workflow of a data science project', duration: '6:45', section: 'Week 2' },
      { index: 13, videoId: 'AvfqElSo_mQ', title: 'Week 2 - Video 4 - Every job function needs to learn how to use data', duration: '6:54', section: 'Week 2' },
      { index: 14, videoId: 'v7-nzt3kj_g', title: 'Week 2 - Video 5 - How to choose an AI project (Part 1)', duration: '7:01', section: 'Week 2' },
      { index: 15, videoId: 'uhcjahIdy04', title: 'Week 2 - Video 6 - How to choose an AI project (Part 2)', duration: '8:10', section: 'Week 2' },
      { index: 16, videoId: 'Uu40-jpxsUk', title: 'Week 2 - Video 7 - Working with an AI team', duration: '8:12', section: 'Week 2' },
      { index: 17, videoId: 'c0AEUOOuf8A', title: 'Week 2 - Video 8 - Technical tools for AI teams (optional)', duration: '6:34', section: 'Week 2' },

      // Week 3 (10 videos)
      { index: 18, videoId: '7SYudSCrghc', title: 'Week 3 - Video 1 - Introduction', duration: '2:37', section: 'Week 3' },
      { index: 19, videoId: 'zqynjRpeqBI', title: 'Week 3 - Video 2 - Case study: Smart speaker', duration: '9:20', section: 'Week 3' },
      { index: 20, videoId: 'xyNCXvQ0U_s', title: 'Week 3 - Video 3 - Case study: Self-driving car', duration: '6:03', section: 'Week 3' },
      { index: 21, videoId: 'Ng7N5muCXM4', title: 'Week 3 - Video 4 - Example roles of an AI team', duration: '8:44', section: 'Week 3' },
      { index: 22, videoId: 'S8brA0Xj-ys', title: 'Week 3 - Video 5 - AI Transformation Playbook (Part 1)', duration: '10:06', section: 'Week 3' },
      { index: 23, videoId: 'h7nck3_dqFs', title: 'Week 3 - Video 6 - AI Transformation Playbook (Part 2)', duration: '14:13', section: 'Week 3' },
      { index: 24, videoId: 'bIwsiXbGeFw', title: 'Week 3 - Video 7 - AI pitfalls to avoid', duration: '2:54', section: 'Week 3' },
      { index: 25, videoId: '9TDA35kLUW0', title: 'Week 3 - Video 8 - Taking your first step in AI', duration: '4:04', section: 'Week 3' },
      { index: 26, videoId: 'aKr29Qs2Aag', title: 'Week 3 - Video 9 - Survey of major AI application areas (optional)', duration: '17:03', section: 'Week 3' },
      { index: 27, videoId: 'Kv_qJvRDCds', title: 'Week 3 - Video 10 - Survey of major AI techniques (optional)', duration: '15:21', section: 'Week 3' },

      // Week 4 (8 videos)
      { index: 28, videoId: '1kFO90kB2fo', title: 'Week 4 - Video 1 - Introduction', duration: '2:31', section: 'Week 4' },
      { index: 29, videoId: '8ZhWtBIl9ts', title: 'Week 4 - Video 2 - A realistic view of AI', duration: '7:13', section: 'Week 4' },
      { index: 30, videoId: '1bGNzboXaD0', title: 'Week 4 - Video 3 - Discrimination / Bias', duration: '9:25', section: 'Week 4' },
      { index: 31, videoId: 'QpPIj-VRQNQ', title: 'Week 4 - Video 4 - Adversarial attacks on AI', duration: '7:56', section: 'Week 4' },
      { index: 32, videoId: 'o0o1hR47Bhc', title: 'Week 4 - Video 5 - Adverse uses of AI', duration: '4:06', section: 'Week 4' },
      { index: 33, videoId: 'oycuLEOP6Kg', title: 'Week 4 - Video 6 - AI and developing economies', duration: '7:33', section: 'Week 4' },
      { index: 34, videoId: 'P9VsuBTnONY', title: 'Week 4 - Video 7 - AI and jobs', duration: '7:13', section: 'Week 4' },
      { index: 35, videoId: 'u5UTGbHP9oE', title: 'Week 4 - Video 8 - Conclusion', duration: '3:46', section: 'Week 4' },
    ],
  },
];

export function findCuratedPlaylistByVideoId(videoId: string): {
  playlist: CuratedYoutubePlaylist;
  indexInPlaylist: number;
} | null {
  for (const pl of CURATED_YOUTUBE_PLAYLISTS) {
    const idx = pl.videos.findIndex((v) => v.videoId === videoId);
    if (idx !== -1) {
      return { playlist: pl, indexInPlaylist: idx };
    }
  }
  return null;
}
