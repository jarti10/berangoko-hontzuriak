export interface WallPost {
  id: string;
  teamId: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  authorInitials: string;
  isCoach: boolean;
  timestamp: string;
  important?: boolean;
  pinned?: boolean;
}

export interface CreateWallPostInput {
  teamId: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  authorInitials: string;
  isCoach: boolean;
  important?: boolean;
  pinned?: boolean;
}
