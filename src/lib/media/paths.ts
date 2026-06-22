/**
 * Central paths for images and media served from /public.
 * Add files under public/images or public/media, then reference them here.
 */

export const imagePaths = {
  logo: "/media/ambee1.png",
  icon: "/icon.svg",
  gallery: {
    familyDays: "/images/gallery/family-days.jpg",
    sportsClubs: "/images/gallery/sports-clubs.jpg",
    birthdayParties: "/images/gallery/birthday-parties.jpg",
    communityEvents: "/images/gallery/community-events.jpg",
    sensorySpaces: "/images/gallery/sensory-spaces.jpg",
    schoolPartnerships: "/images/gallery/school-partnerships.jpg",
  },
  team: {
    david: "/images/team/david-silvester.jpg",
    jennifer: "/images/team/jennifer-frost.jpg",
  },
} as const;

export const mediaPaths = {
  logo: "/media/ambee1.png",
} as const;

export function imagePath(path: string): string {
  return path.startsWith("/") ? path : `/images/${path}`;
}

export function mediaPath(path: string): string {
  return path.startsWith("/") ? path : `/media/${path}`;
}
