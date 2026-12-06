import platformIcons from '~/assets/icons/social-platforms.json';

export type SocialId = keyof typeof platformIcons;

export interface SocialProfile {
  id: SocialId;
  platform: string;
  nickname: string;
  url: string;
  /** Tailwind text color used by the contact grid. */
  color: string;
  /** Also shown in the compact list on the home page. */
  featured?: boolean;
}

export const contactEmail = 'fswwdza@gmail.com';

export const githubProfile = {
  id: 'github',
  platform: 'GitHub',
  nickname: '13RTK',
  url: 'https://github.com/13RTK',
  color: 'text-base-content',
  featured: true,
} satisfies SocialProfile;

export const bilibiliProfile = {
  id: 'bilibili',
  platform: '哔哩哔哩',
  nickname: 'HDAlex_John',
  url: 'https://space.bilibili.com/337242418',
  color: 'text-[#0086b0] dark:text-[#55cbf4]',
  featured: true,
} satisfies SocialProfile;

/** Single source for every identity linked across the site. */
export const socialProfiles: SocialProfile[] = [
  githubProfile,
  bilibiliProfile,
  {
    id: 'x',
    platform: 'X',
    nickname: 'Alex',
    url: 'https://x.com/dZ0cCwulZMLtCVT',
    color: 'text-base-content',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    nickname: 'HDAlex_John',
    url: 'https://www.youtube.com/@johnalex8881',
    color: 'text-[#e6002d] dark:text-[#ff4966]',
  },
  {
    id: 'xiaohongshu',
    platform: '小红书',
    nickname: '魂帝HD',
    url: 'https://www.xiaohongshu.com/user/profile/65c0e127000000000e023949',
    color: 'text-[#e50039] dark:text-[#ff537b]',
  },
  {
    id: 'spotify',
    platform: 'Spotify',
    nickname: 'Alex',
    url: 'https://open.spotify.com/user/31ctdjwof3f5z2satwcazxlx2exm',
    color: 'text-[#087c39] dark:text-[#1ed760]',
  },
  {
    id: 'xiaoyuzhou',
    platform: '小宇宙',
    nickname: 'HDAlex_John',
    url: 'https://www.xiaoyuzhoufm.com/podcast/68abb1781ed432ebb3d25d87',
    color: 'text-[#087c93] dark:text-[#69d6eb]',
  },
];

export const featuredSocialProfiles = socialProfiles.filter(
  (profile) => profile.featured,
);
