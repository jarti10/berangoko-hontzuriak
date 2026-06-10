export type GlobalRole = 'superadmin' | 'admin_club' | 'user'
export type TeamRole = 'jugador' | 'entrenador' | 'admin_equipo'
export type AttendanceStatus = 'voy' | 'no_voy' | 'duda'
export type AvailabilityStatus = 'disponible' | 'no_disponible' | 'duda'
export type AbsenceReason = 'lesion' | 'trabajo' | 'estudios' | 'viaje' | 'enfermedad' | 'personal' | 'otro'
export type EventType = 'training' | 'match'
export type MatchStatus = 'scheduled' | 'live' | 'finished' | 'cancelled'
export type WallPostType = 'normal' | 'important' | 'pinned'
export type NotificationStatus = 'pending' | 'sent' | 'failed'
export type FileType = 'image' | 'video' | 'document'
export type FilePurpose = 'profile_photo' | 'team_logo' | 'team_cover' | 'post_media'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          display_name: string | null
          profile_photo_url: string | null
          global_role: GlobalRole
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      clubs: {
        Row: {
          id: string
          name: string
          logo_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['clubs']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['clubs']['Insert']>
      }
      teams: {
        Row: {
          id: string
          club_id: string
          name: string
          short_name: string | null
          category: string | null
          season: string | null
          description: string | null
          slogan: string | null
          logo_url: string | null
          cover_image_url: string | null
          primary_color: string
          secondary_color: string
          accent_color: string
          theme_mode: 'light' | 'dark'
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['teams']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['teams']['Insert']>
      }
      team_members: {
        Row: {
          id: string
          team_id: string
          user_id: string
          role_in_team: TeamRole
          number: number | null
          position: string | null
          active: boolean
          joined_at: string
        }
        Insert: Omit<Database['public']['Tables']['team_members']['Row'], 'id' | 'joined_at'>
        Update: Partial<Database['public']['Tables']['team_members']['Insert']>
      }
      trainings: {
        Row: {
          id: string
          team_id: string
          date: string
          start_time: string
          end_time: string | null
          location: string | null
          notes: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['trainings']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['trainings']['Insert']>
      }
      matches: {
        Row: {
          id: string
          team_id: string
          date: string
          start_time: string
          home_team: string
          away_team: string
          location: string | null
          competition: string | null
          external_url: string | null
          status: MatchStatus
          home_score: number | null
          away_score: number | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['matches']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['matches']['Insert']>
      }
      attendance_responses: {
        Row: {
          id: string
          user_id: string
          team_id: string
          event_type: EventType
          event_id: string
          status: AttendanceStatus | AvailabilityStatus
          absence_reason: AbsenceReason | null
          absence_comment: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['attendance_responses']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['attendance_responses']['Insert']>
      }
      wall_posts: {
        Row: {
          id: string
          team_id: string
          author_id: string
          title: string
          body: string
          type: WallPostType
          is_pinned: boolean
          is_important: boolean
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['wall_posts']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['wall_posts']['Insert']>
      }
      wall_comments: {
        Row: {
          id: string
          post_id: string
          author_id: string
          body: string
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['wall_comments']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['wall_comments']['Insert']>
      }
      notifications: {
        Row: {
          id: string
          team_id: string
          user_id: string
          type: string
          title: string
          body: string
          event_type: EventType | null
          event_id: string | null
          post_id: string | null
          scheduled_for: string | null
          sent_at: string | null
          status: NotificationStatus
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>
      }
      media_files: {
        Row: {
          id: string
          owner_id: string
          team_id: string | null
          file_url: string
          file_type: FileType
          purpose: FilePurpose
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['media_files']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['media_files']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
