export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      _secrets_internal: {
        Row: {
          key: string
          val: string
        }
        Insert: {
          key: string
          val: string
        }
        Update: {
          key?: string
          val?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          barcode: string | null
          brand_id: string | null
          created_at: string
          event_name: string
          id: string
          properties: Json | null
          session_id: string
        }
        Insert: {
          barcode?: string | null
          brand_id?: string | null
          created_at?: string
          event_name: string
          id?: string
          properties?: Json | null
          session_id: string
        }
        Update: {
          barcode?: string | null
          brand_id?: string | null
          created_at?: string
          event_name?: string
          id?: string
          properties?: Json | null
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "analytics_sessions"
            referencedColumns: ["session_id"]
          },
        ]
      }
      analytics_sessions: {
        Row: {
          device_type: string | null
          ended_at: string | null
          scan_count: number
          session_id: string
          source: string | null
          started_at: string
          user_id: string | null
        }
        Insert: {
          device_type?: string | null
          ended_at?: string | null
          scan_count?: number
          session_id: string
          source?: string | null
          started_at?: string
          user_id?: string | null
        }
        Update: {
          device_type?: string | null
          ended_at?: string | null
          scan_count?: number
          session_id?: string
          source?: string | null
          started_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      api_error_log: {
        Row: {
          id: number
          message: string | null
          occurred_at: string
          source: string
          status: number | null
        }
        Insert: {
          id?: number
          message?: string | null
          occurred_at?: string
          source: string
          status?: number | null
        }
        Update: {
          id?: number
          message?: string | null
          occurred_at?: string
          source?: string
          status?: number | null
        }
        Relationships: []
      }
      api_rate_config: {
        Row: {
          limit_per_window: number
          source: string
          window_kind: string
        }
        Insert: {
          limit_per_window: number
          source: string
          window_kind: string
        }
        Update: {
          limit_per_window?: number
          source?: string
          window_kind?: string
        }
        Relationships: []
      }
      api_rate_limits: {
        Row: {
          call_count: number
          source: string
          updated_at: string
          window_start: string
        }
        Insert: {
          call_count?: number
          source: string
          updated_at?: string
          window_start: string
        }
        Update: {
          call_count?: number
          source?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      app_config: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      article_brand_matches: {
        Row: {
          brand_id: string
          confidence: number
          decided: boolean
          decided_at: string | null
          id: string
          item_id: string
          method: string
        }
        Insert: {
          brand_id: string
          confidence: number
          decided?: boolean
          decided_at?: string | null
          id?: string
          item_id: string
          method: string
        }
        Update: {
          brand_id?: string
          confidence?: number
          decided?: boolean
          decided_at?: string | null
          id?: string
          item_id?: string
          method?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "article_brand_matches_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brand_matches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "rss_items"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_managers: {
        Row: {
          name: string
        }
        Insert: {
          name: string
        }
        Update: {
          name?: string
        }
        Relationships: []
      }
      brand_aliases: {
        Row: {
          canonical_brand_id: string
          created_at: string
          created_by: string | null
          external_name: string
          id: string
          normalized_name: string | null
          source: string
        }
        Insert: {
          canonical_brand_id: string
          created_at?: string
          created_by?: string | null
          external_name: string
          id?: string
          normalized_name?: string | null
          source: string
        }
        Update: {
          canonical_brand_id?: string
          created_at?: string
          created_by?: string | null
          external_name?: string
          id?: string
          normalized_name?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_aliases_canonical_brand_id_fkey"
            columns: ["canonical_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_alternatives: {
        Row: {
          alternative_brand_id: string
          alternative_type: string
          brand_id: string
          created_at: string
          id: string
          reason: string
          score: number | null
          updated_at: string
        }
        Insert: {
          alternative_brand_id: string
          alternative_type?: string
          brand_id: string
          created_at?: string
          id?: string
          reason?: string
          score?: number | null
          updated_at?: string
        }
        Update: {
          alternative_brand_id?: string
          alternative_type?: string
          brand_id?: string
          created_at?: string
          id?: string
          reason?: string
          score?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_alternative_brand_id_fkey"
            columns: ["alternative_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_alternatives_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_api_usage: {
        Row: {
          brand_id: string
          calls_today: number
          last_call_at: string | null
          updated_at: string
          window_start: string
        }
        Insert: {
          brand_id: string
          calls_today?: number
          last_call_at?: string | null
          updated_at?: string
          window_start?: string
        }
        Update: {
          brand_id?: string
          calls_today?: number
          last_call_at?: string | null
          updated_at?: string
          window_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_api_usage_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_attributes: {
        Row: {
          attribute_type: string
          brand_id: string
          confidence: number | null
          id: string
          last_updated: string
          source: string | null
        }
        Insert: {
          attribute_type: string
          brand_id: string
          confidence?: number | null
          id?: string
          last_updated?: string
          source?: string | null
        }
        Update: {
          attribute_type?: string
          brand_id?: string
          confidence?: number | null
          id?: string
          last_updated?: string
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_attributes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_baselines: {
        Row: {
          articles_analyzed: number
          articles_per_week: number
          avg_sources_per_article: number
          baseline_complete: boolean
          baseline_environment: number
          baseline_labor: number
          baseline_politics: number
          baseline_social: number
          brand_id: string
          common_categories: Json
          created_at: string
          environment_frequency: number
          labor_frequency: number
          median_sentiment: number
          politics_frequency: number
          scan_completed_at: string | null
          scan_started_at: string | null
          social_frequency: number
          unique_domains: number
          updated_at: string
        }
        Insert: {
          articles_analyzed?: number
          articles_per_week?: number
          avg_sources_per_article?: number
          baseline_complete?: boolean
          baseline_environment?: number
          baseline_labor?: number
          baseline_politics?: number
          baseline_social?: number
          brand_id: string
          common_categories?: Json
          created_at?: string
          environment_frequency?: number
          labor_frequency?: number
          median_sentiment?: number
          politics_frequency?: number
          scan_completed_at?: string | null
          scan_started_at?: string | null
          social_frequency?: number
          unique_domains?: number
          updated_at?: string
        }
        Update: {
          articles_analyzed?: number
          articles_per_week?: number
          avg_sources_per_article?: number
          baseline_complete?: boolean
          baseline_environment?: number
          baseline_labor?: number
          baseline_politics?: number
          baseline_social?: number
          brand_id?: string
          common_categories?: Json
          created_at?: string
          environment_frequency?: number
          labor_frequency?: number
          median_sentiment?: number
          politics_frequency?: number
          scan_completed_at?: string | null
          scan_started_at?: string | null
          social_frequency?: number
          unique_domains?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_baselines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_categories: {
        Row: {
          created_at: string
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      brand_corrections: {
        Row: {
          brand_id: string
          created_at: string
          id: string
          proposed_changes: Json
          proposed_name: string | null
          proposed_website: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitter_user_id: string | null
          updated_at: string
        }
        Insert: {
          brand_id: string
          created_at?: string
          id?: string
          proposed_changes?: Json
          proposed_name?: string | null
          proposed_website?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitter_user_id?: string | null
          updated_at?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          id?: string
          proposed_changes?: Json
          proposed_name?: string | null
          proposed_website?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitter_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_corrections_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_daily_digest: {
        Row: {
          brand_id: string
          created_at: string
          events_count: number
          id: string
          top_categories: Json
          window_end: string
          window_start: string
        }
        Insert: {
          brand_id: string
          created_at?: string
          events_count?: number
          id?: string
          top_categories?: Json
          window_end: string
          window_start: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          events_count?: number
          id?: string
          top_categories?: Json
          window_end?: string
          window_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_daily_digest_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_data_mappings: {
        Row: {
          brand_id: string
          created_at: string
          external_id: string | null
          id: string
          label: string | null
          query: string | null
          source: string
          updated_at: string
        }
        Insert: {
          brand_id: string
          created_at?: string
          external_id?: string | null
          id?: string
          label?: string | null
          query?: string | null
          source: string
          updated_at?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          external_id?: string | null
          id?: string
          label?: string | null
          query?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_data_mappings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_display_profiles: {
        Row: {
          brand_id: string
          category_label: string | null
          created_at: string
          display_name: string
          last_enriched_at: string
          logo_source: string | null
          logo_status: string
          logo_url: string | null
          normalized_name: string
          parent_display_name: string | null
          profile_completeness: number
          profile_status: string
          score_state: string
          summary: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          brand_id: string
          category_label?: string | null
          created_at?: string
          display_name: string
          last_enriched_at?: string
          logo_source?: string | null
          logo_status?: string
          logo_url?: string | null
          normalized_name: string
          parent_display_name?: string | null
          profile_completeness?: number
          profile_status?: string
          score_state?: string
          summary?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          brand_id?: string
          category_label?: string | null
          created_at?: string
          display_name?: string
          last_enriched_at?: string
          logo_source?: string | null
          logo_status?: string
          logo_url?: string | null
          normalized_name?: string
          parent_display_name?: string | null
          profile_completeness?: number
          profile_status?: string
          score_state?: string
          summary?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_display_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_enrichment_issues: {
        Row: {
          brand_id: string
          created_at: string
          detected_value: string | null
          id: string
          issue_type: string
          proposed_fix: string | null
          resolved_at: string | null
          severity: string
        }
        Insert: {
          brand_id: string
          created_at?: string
          detected_value?: string | null
          id?: string
          issue_type: string
          proposed_fix?: string | null
          resolved_at?: string | null
          severity?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          detected_value?: string | null
          id?: string
          issue_type?: string
          proposed_fix?: string | null
          resolved_at?: string | null
          severity?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_issues_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_enrichment_queue: {
        Row: {
          attempts: number | null
          brand_id: string | null
          created_at: string | null
          error_message: string | null
          id: string
          next_run_at: string | null
          status: string
          task: string
          updated_at: string | null
        }
        Insert: {
          attempts?: number | null
          brand_id?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          next_run_at?: string | null
          status?: string
          task?: string
          updated_at?: string | null
        }
        Update: {
          attempts?: number | null
          brand_id?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          next_run_at?: string | null
          status?: string
          task?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_enrichment_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_events: {
        Row: {
          ai_model_version: string | null
          ai_summary: string | null
          article_text: string | null
          brand_id: string
          brand_relevance_score: number | null
          category: Database["public"]["Enums"]["event_category"]
          category_code: string | null
          category_confidence: number | null
          category_impacts: Json | null
          category_score: number | null
          community_multiplier: number | null
          company_response_date: string | null
          company_response_summary: string | null
          company_response_url: string | null
          created_at: string
          credibility: number | null
          decay_multiplier: number | null
          description: string
          disambiguation_reason: string | null
          disputed: boolean | null
          downvotes: number | null
          duplicate_cluster_id: string | null
          duplicate_of: string | null
          event_date: string | null
          event_id: string
          feed_visible: boolean
          impact_confidence: number | null
          impact_environment: number | null
          impact_labor: number | null
          impact_politics: number | null
          impact_social: number | null
          is_irrelevant: boolean | null
          is_marketing_noise: boolean | null
          is_press_release: boolean | null
          is_test: boolean
          jurisdiction: string | null
          keyword_matches: Json | null
          noise_reason: string | null
          occurred_at: string | null
          orientation: Database["public"]["Enums"]["event_orientation"] | null
          profile_relevant: boolean
          raw_data: Json | null
          relevance_reason: string | null
          relevance_score_norm: number | null
          relevance_score_raw: number
          resolved: boolean | null
          score_eligible: boolean | null
          score_excluded_reason: string | null
          secondary_categories: string[] | null
          secondary_category: string | null
          severity: string | null
          source_tier: string | null
          source_url: string | null
          source_url_sha256: string | null
          title: string | null
          updated_at: string
          upvotes: number | null
          verification: Database["public"]["Enums"]["verification_level"] | null
          verification_factor: number | null
          verified: boolean | null
          weighted_impact_score: number | null
        }
        Insert: {
          ai_model_version?: string | null
          ai_summary?: string | null
          article_text?: string | null
          brand_id: string
          brand_relevance_score?: number | null
          category?: Database["public"]["Enums"]["event_category"]
          category_code?: string | null
          category_confidence?: number | null
          category_impacts?: Json | null
          category_score?: number | null
          community_multiplier?: number | null
          company_response_date?: string | null
          company_response_summary?: string | null
          company_response_url?: string | null
          created_at?: string
          credibility?: number | null
          decay_multiplier?: number | null
          description: string
          disambiguation_reason?: string | null
          disputed?: boolean | null
          downvotes?: number | null
          duplicate_cluster_id?: string | null
          duplicate_of?: string | null
          event_date?: string | null
          event_id?: string
          feed_visible?: boolean
          impact_confidence?: number | null
          impact_environment?: number | null
          impact_labor?: number | null
          impact_politics?: number | null
          impact_social?: number | null
          is_irrelevant?: boolean | null
          is_marketing_noise?: boolean | null
          is_press_release?: boolean | null
          is_test?: boolean
          jurisdiction?: string | null
          keyword_matches?: Json | null
          noise_reason?: string | null
          occurred_at?: string | null
          orientation?: Database["public"]["Enums"]["event_orientation"] | null
          profile_relevant?: boolean
          raw_data?: Json | null
          relevance_reason?: string | null
          relevance_score_norm?: number | null
          relevance_score_raw?: number
          resolved?: boolean | null
          score_eligible?: boolean | null
          score_excluded_reason?: string | null
          secondary_categories?: string[] | null
          secondary_category?: string | null
          severity?: string | null
          source_tier?: string | null
          source_url?: string | null
          source_url_sha256?: string | null
          title?: string | null
          updated_at?: string
          upvotes?: number | null
          verification?:
            | Database["public"]["Enums"]["verification_level"]
            | null
          verification_factor?: number | null
          verified?: boolean | null
          weighted_impact_score?: number | null
        }
        Update: {
          ai_model_version?: string | null
          ai_summary?: string | null
          article_text?: string | null
          brand_id?: string
          brand_relevance_score?: number | null
          category?: Database["public"]["Enums"]["event_category"]
          category_code?: string | null
          category_confidence?: number | null
          category_impacts?: Json | null
          category_score?: number | null
          community_multiplier?: number | null
          company_response_date?: string | null
          company_response_summary?: string | null
          company_response_url?: string | null
          created_at?: string
          credibility?: number | null
          decay_multiplier?: number | null
          description?: string
          disambiguation_reason?: string | null
          disputed?: boolean | null
          downvotes?: number | null
          duplicate_cluster_id?: string | null
          duplicate_of?: string | null
          event_date?: string | null
          event_id?: string
          feed_visible?: boolean
          impact_confidence?: number | null
          impact_environment?: number | null
          impact_labor?: number | null
          impact_politics?: number | null
          impact_social?: number | null
          is_irrelevant?: boolean | null
          is_marketing_noise?: boolean | null
          is_press_release?: boolean | null
          is_test?: boolean
          jurisdiction?: string | null
          keyword_matches?: Json | null
          noise_reason?: string | null
          occurred_at?: string | null
          orientation?: Database["public"]["Enums"]["event_orientation"] | null
          profile_relevant?: boolean
          raw_data?: Json | null
          relevance_reason?: string | null
          relevance_score_norm?: number | null
          relevance_score_raw?: number
          resolved?: boolean | null
          score_eligible?: boolean | null
          score_excluded_reason?: string | null
          secondary_categories?: string[] | null
          secondary_category?: string | null
          severity?: string | null
          source_tier?: string | null
          source_url?: string | null
          source_url_sha256?: string | null
          title?: string | null
          updated_at?: string
          upvotes?: number | null
          verification?:
            | Database["public"]["Enums"]["verification_level"]
            | null
          verification_factor?: number | null
          verified?: boolean | null
          weighted_impact_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "brand_events_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      brand_feature_flags: {
        Row: {
          brand_id: string
          enabled: boolean
          key: string
        }
        Insert: {
          brand_id: string
          enabled?: boolean
          key: string
        }
        Update: {
          brand_id?: string
          enabled?: boolean
          key?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_feature_flags_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_identity_candidates: {
        Row: {
          brand_id: string
          candidate_domain: string | null
          candidate_name: string
          candidate_qid: string
          created_at: string | null
          id: string
          is_selected: boolean | null
          reasons: Json | null
          score: number
          source: string | null
        }
        Insert: {
          brand_id: string
          candidate_domain?: string | null
          candidate_name: string
          candidate_qid: string
          created_at?: string | null
          id?: string
          is_selected?: boolean | null
          reasons?: Json | null
          score?: number
          source?: string | null
        }
        Update: {
          brand_id?: string
          candidate_domain?: string | null
          candidate_name?: string
          candidate_qid?: string
          created_at?: string | null
          id?: string
          is_selected?: boolean | null
          reasons?: Json | null
          score?: number
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_identity_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_match_policy: {
        Row: {
          blocked_context: string[] | null
          brand_id: string
          created_at: string
          match_mode: string
          required_context: string[] | null
          updated_at: string
        }
        Insert: {
          blocked_context?: string[] | null
          brand_id: string
          created_at?: string
          match_mode?: string
          required_context?: string[] | null
          updated_at?: string
        }
        Update: {
          blocked_context?: string[] | null
          brand_id?: string
          created_at?: string
          match_mode?: string
          required_context?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_match_policy_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_ownerships: {
        Row: {
          brand_id: string
          confidence: number | null
          created_at: string
          effective_date: string | null
          id: string
          parent_brand_id: string
          relationship_type: Database["public"]["Enums"]["ownership_relation"]
          source: string
          source_url: string | null
          updated_at: string
        }
        Insert: {
          brand_id: string
          confidence?: number | null
          created_at?: string
          effective_date?: string | null
          id?: string
          parent_brand_id: string
          relationship_type: Database["public"]["Enums"]["ownership_relation"]
          source: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          brand_id?: string
          confidence?: number | null
          created_at?: string
          effective_date?: string | null
          id?: string
          parent_brand_id?: string
          relationship_type?: Database["public"]["Enums"]["ownership_relation"]
          source?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_ownerships_parent_brand_id_fkey"
            columns: ["parent_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_score_audit: {
        Row: {
          audit_id: string
          brand_id: string | null
          classifier_version: string | null
          computed_at: string | null
          date_range_end: string | null
          date_range_start: string | null
          events_after_cap: number | null
          events_after_dedup: number | null
          events_considered: number | null
          events_that_moved_score: number | null
          previous_score_overall: number | null
          score_delta: number | null
          score_environment: number | null
          score_labor: number | null
          score_overall: number | null
          score_politics: number | null
          score_social: number | null
          top_negative_event_id: string | null
          top_positive_event_id: string | null
        }
        Insert: {
          audit_id?: string
          brand_id?: string | null
          classifier_version?: string | null
          computed_at?: string | null
          date_range_end?: string | null
          date_range_start?: string | null
          events_after_cap?: number | null
          events_after_dedup?: number | null
          events_considered?: number | null
          events_that_moved_score?: number | null
          previous_score_overall?: number | null
          score_delta?: number | null
          score_environment?: number | null
          score_labor?: number | null
          score_overall?: number | null
          score_politics?: number | null
          score_social?: number | null
          top_negative_event_id?: string | null
          top_positive_event_id?: string | null
        }
        Update: {
          audit_id?: string
          brand_id?: string | null
          classifier_version?: string | null
          computed_at?: string | null
          date_range_end?: string | null
          date_range_start?: string | null
          events_after_cap?: number | null
          events_after_dedup?: number | null
          events_considered?: number | null
          events_that_moved_score?: number | null
          previous_score_overall?: number | null
          score_delta?: number | null
          score_environment?: number | null
          score_labor?: number | null
          score_overall?: number | null
          score_politics?: number | null
          score_social?: number | null
          top_negative_event_id?: string | null
          top_positive_event_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_score_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_scores: {
        Row: {
          brand_id: string
          breakdown: Json | null
          created_at: string
          id: string
          last_updated: string
          politics_alignment: number | null
          politics_intensity: number | null
          reason_json: Json | null
          recomputed_at: string | null
          score: number | null
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
          updated_at: string | null
          window_end: string | null
          window_start: string | null
        }
        Insert: {
          brand_id: string
          breakdown?: Json | null
          created_at?: string
          id?: string
          last_updated?: string
          politics_alignment?: number | null
          politics_intensity?: number | null
          reason_json?: Json | null
          recomputed_at?: string | null
          score?: number | null
          score_environment?: number
          score_labor?: number
          score_politics?: number
          score_social?: number
          updated_at?: string | null
          window_end?: string | null
          window_start?: string | null
        }
        Update: {
          brand_id?: string
          breakdown?: Json | null
          created_at?: string
          id?: string
          last_updated?: string
          politics_alignment?: number | null
          politics_intensity?: number | null
          reason_json?: Json | null
          recomputed_at?: string | null
          score?: number | null
          score_environment?: number
          score_labor?: number
          score_politics?: number
          score_social?: number
          updated_at?: string | null
          window_end?: string | null
          window_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_scores_history: {
        Row: {
          brand_id: string
          recorded_at: string
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
        }
        Insert: {
          brand_id: string
          recorded_at?: string
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
        }
        Update: {
          brand_id?: string
          recorded_at?: string
          score_environment?: number
          score_labor?: number
          score_politics?: number
          score_social?: number
        }
        Relationships: [
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_history_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_seed_stage: {
        Row: {
          category_slug: string | null
          created_at: string | null
          id: number
          is_independent: boolean | null
          name: string
          parent_company: string | null
          reject_reason: string | null
          rejected: boolean | null
          website: string | null
        }
        Insert: {
          category_slug?: string | null
          created_at?: string | null
          id?: number
          is_independent?: boolean | null
          name: string
          parent_company?: string | null
          reject_reason?: string | null
          rejected?: boolean | null
          website?: string | null
        }
        Update: {
          category_slug?: string | null
          created_at?: string | null
          id?: number
          is_independent?: boolean | null
          name?: string
          parent_company?: string | null
          reject_reason?: string | null
          rejected?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
      brand_slug_aliases: {
        Row: {
          alias: string
          brand_id: string
          created_at: string | null
          id: string
        }
        Insert: {
          alias: string
          brand_id: string
          created_at?: string | null
          id?: string
        }
        Update: {
          alias?: string
          brand_id?: string
          created_at?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_slug_aliases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_social_baseline: {
        Row: {
          brand_id: string
          brand_name: string
          doc_count: number
          fetched_at: string
          id: string
          median_tone: number
        }
        Insert: {
          brand_id: string
          brand_name: string
          doc_count: number
          fetched_at?: string
          id?: string
          median_tone: number
        }
        Update: {
          brand_id?: string
          brand_name?: string
          doc_count?: number
          fetched_at?: string
          id?: string
          median_tone?: number
        }
        Relationships: [
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_social_baseline_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          aliases: string[] | null
          baseline_vector: Json | null
          built_at: string | null
          canonical_domain: string | null
          category_slug: string | null
          company_size: string | null
          company_type: Database["public"]["Enums"]["company_type_enum"] | null
          confidence_notes: string | null
          confidence_overall: number | null
          coverage_priority: number | null
          created_at: string
          description: string | null
          description_lang: string | null
          description_source: string | null
          enrichment_attempts: number | null
          enrichment_error: string | null
          enrichment_stage: string | null
          enrichment_stage_updated_at: string | null
          enrichment_started_at: string | null
          id: string
          identity_confidence: string | null
          identity_notes: string | null
          ingestion_frequency: string | null
          is_active: boolean | null
          is_test: boolean
          last_build_error: string | null
          last_enriched_at: string | null
          last_ingestion_status: string | null
          last_material_event_at: string | null
          last_news_check_at: string | null
          last_news_ingestion: string | null
          logo_attribution: string | null
          logo_etag: string | null
          logo_last_checked: string | null
          logo_source: string | null
          logo_url: string | null
          material_event_count_30d: number | null
          monitoring_config: Json | null
          name: string
          news_coverage_status: string | null
          news_vector_cache: Json | null
          news_vector_updated_at: string | null
          newsroom_domains: string[] | null
          next_enrichment_at: string | null
          norm_name: string | null
          normalized_name: string | null
          ownership_confidence: string | null
          parent_company: string | null
          parent_company_id: string | null
          push_paused: boolean
          slug: string
          status: string | null
          subcategory_slug: string | null
          ticker: string | null
          updated_at: string
          website: string | null
          wikidata_qid: string | null
        }
        Insert: {
          aliases?: string[] | null
          baseline_vector?: Json | null
          built_at?: string | null
          canonical_domain?: string | null
          category_slug?: string | null
          company_size?: string | null
          company_type?: Database["public"]["Enums"]["company_type_enum"] | null
          confidence_notes?: string | null
          confidence_overall?: number | null
          coverage_priority?: number | null
          created_at?: string
          description?: string | null
          description_lang?: string | null
          description_source?: string | null
          enrichment_attempts?: number | null
          enrichment_error?: string | null
          enrichment_stage?: string | null
          enrichment_stage_updated_at?: string | null
          enrichment_started_at?: string | null
          id?: string
          identity_confidence?: string | null
          identity_notes?: string | null
          ingestion_frequency?: string | null
          is_active?: boolean | null
          is_test?: boolean
          last_build_error?: string | null
          last_enriched_at?: string | null
          last_ingestion_status?: string | null
          last_material_event_at?: string | null
          last_news_check_at?: string | null
          last_news_ingestion?: string | null
          logo_attribution?: string | null
          logo_etag?: string | null
          logo_last_checked?: string | null
          logo_source?: string | null
          logo_url?: string | null
          material_event_count_30d?: number | null
          monitoring_config?: Json | null
          name: string
          news_coverage_status?: string | null
          news_vector_cache?: Json | null
          news_vector_updated_at?: string | null
          newsroom_domains?: string[] | null
          next_enrichment_at?: string | null
          norm_name?: string | null
          normalized_name?: string | null
          ownership_confidence?: string | null
          parent_company?: string | null
          parent_company_id?: string | null
          push_paused?: boolean
          slug: string
          status?: string | null
          subcategory_slug?: string | null
          ticker?: string | null
          updated_at?: string
          website?: string | null
          wikidata_qid?: string | null
        }
        Update: {
          aliases?: string[] | null
          baseline_vector?: Json | null
          built_at?: string | null
          canonical_domain?: string | null
          category_slug?: string | null
          company_size?: string | null
          company_type?: Database["public"]["Enums"]["company_type_enum"] | null
          confidence_notes?: string | null
          confidence_overall?: number | null
          coverage_priority?: number | null
          created_at?: string
          description?: string | null
          description_lang?: string | null
          description_source?: string | null
          enrichment_attempts?: number | null
          enrichment_error?: string | null
          enrichment_stage?: string | null
          enrichment_stage_updated_at?: string | null
          enrichment_started_at?: string | null
          id?: string
          identity_confidence?: string | null
          identity_notes?: string | null
          ingestion_frequency?: string | null
          is_active?: boolean | null
          is_test?: boolean
          last_build_error?: string | null
          last_enriched_at?: string | null
          last_ingestion_status?: string | null
          last_material_event_at?: string | null
          last_news_check_at?: string | null
          last_news_ingestion?: string | null
          logo_attribution?: string | null
          logo_etag?: string | null
          logo_last_checked?: string | null
          logo_source?: string | null
          logo_url?: string | null
          material_event_count_30d?: number | null
          monitoring_config?: Json | null
          name?: string
          news_coverage_status?: string | null
          news_vector_cache?: Json | null
          news_vector_updated_at?: string | null
          newsroom_domains?: string[] | null
          next_enrichment_at?: string | null
          norm_name?: string | null
          normalized_name?: string | null
          ownership_confidence?: string | null
          parent_company?: string | null
          parent_company_id?: string | null
          push_paused?: boolean
          slug?: string
          status?: string | null
          subcategory_slug?: string | null
          ticker?: string | null
          updated_at?: string
          website?: string | null
          wikidata_qid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brands_category_slug_fkey"
            columns: ["category_slug"]
            isOneToOne: false
            referencedRelation: "brand_categories"
            referencedColumns: ["slug"]
          },
        ]
      }
      classification_audit: {
        Row: {
          brand_id: string | null
          confidence: number
          created_at: string | null
          event_id: string
          keyword_scores: Json | null
          primary_code: string
          secondary_codes: string[] | null
          source_domain: string | null
        }
        Insert: {
          brand_id?: string | null
          confidence: number
          created_at?: string | null
          event_id: string
          keyword_scores?: Json | null
          primary_code: string
          secondary_codes?: string[] | null
          source_domain?: string | null
        }
        Update: {
          brand_id?: string | null
          confidence?: number
          created_at?: string | null
          event_id?: string
          keyword_scores?: Json | null
          primary_code?: string
          secondary_codes?: string[] | null
          source_domain?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "classification_audit_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "classification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      community_ratings: {
        Row: {
          brand_id: string
          category: string
          context_note: string | null
          created_at: string
          evidence_event_id: string | null
          evidence_url: string | null
          id: string
          ip_hash: string | null
          score: number
          source_trust_tier: number | null
          ua_hash: string | null
          updated_at: string
          user_id: string
          weight: number
        }
        Insert: {
          brand_id: string
          category: string
          context_note?: string | null
          created_at?: string
          evidence_event_id?: string | null
          evidence_url?: string | null
          id?: string
          ip_hash?: string | null
          score: number
          source_trust_tier?: number | null
          ua_hash?: string | null
          updated_at?: string
          user_id: string
          weight?: number
        }
        Update: {
          brand_id?: string
          category?: string
          context_note?: string | null
          created_at?: string
          evidence_event_id?: string | null
          evidence_url?: string | null
          id?: string
          ip_hash?: string | null
          score?: number
          source_trust_tier?: number | null
          ua_hash?: string | null
          updated_at?: string
          user_id?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "community_ratings_evidence_event_id_fkey"
            columns: ["evidence_event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      companies: {
        Row: {
          company_type: Database["public"]["Enums"]["company_type"] | null
          country: string | null
          created_at: string | null
          description: string | null
          description_lang: string | null
          description_source: string | null
          entity_type: Database["public"]["Enums"]["entity_type"] | null
          exchange: string | null
          founded_year: number | null
          id: string
          identifiers_updated_at: string | null
          identity_sources: string[] | null
          is_public: boolean | null
          jurisdiction: string | null
          last_sec_refresh: string | null
          legal_name: string | null
          lei: string | null
          logo_source: string | null
          logo_url: string | null
          name: string
          normalized_name: string | null
          official_website: string | null
          opencorporates_id: string | null
          ownership_structure: Json | null
          parent_company_id: string | null
          sec_cik: string | null
          ticker: string | null
          updated_at: string | null
          website_domain: string | null
          wikidata_qid: string | null
          wikipedia_title: string | null
        }
        Insert: {
          company_type?: Database["public"]["Enums"]["company_type"] | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          description_lang?: string | null
          description_source?: string | null
          entity_type?: Database["public"]["Enums"]["entity_type"] | null
          exchange?: string | null
          founded_year?: number | null
          id?: string
          identifiers_updated_at?: string | null
          identity_sources?: string[] | null
          is_public?: boolean | null
          jurisdiction?: string | null
          last_sec_refresh?: string | null
          legal_name?: string | null
          lei?: string | null
          logo_source?: string | null
          logo_url?: string | null
          name: string
          normalized_name?: string | null
          official_website?: string | null
          opencorporates_id?: string | null
          ownership_structure?: Json | null
          parent_company_id?: string | null
          sec_cik?: string | null
          ticker?: string | null
          updated_at?: string | null
          website_domain?: string | null
          wikidata_qid?: string | null
          wikipedia_title?: string | null
        }
        Update: {
          company_type?: Database["public"]["Enums"]["company_type"] | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          description_lang?: string | null
          description_source?: string | null
          entity_type?: Database["public"]["Enums"]["entity_type"] | null
          exchange?: string | null
          founded_year?: number | null
          id?: string
          identifiers_updated_at?: string | null
          identity_sources?: string[] | null
          is_public?: boolean | null
          jurisdiction?: string | null
          last_sec_refresh?: string | null
          legal_name?: string | null
          lei?: string | null
          logo_source?: string | null
          logo_url?: string | null
          name?: string
          normalized_name?: string | null
          official_website?: string | null
          opencorporates_id?: string | null
          ownership_structure?: Json | null
          parent_company_id?: string | null
          sec_cik?: string | null
          ticker?: string | null
          updated_at?: string | null
          website_domain?: string | null
          wikidata_qid?: string | null
          wikipedia_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "companies_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_groups_cache: {
        Row: {
          company_id: string
          control_chain_json: Json
          last_refreshed: string | null
          shareholder_breakdown_json: Json
          siblings_json: Json
        }
        Insert: {
          company_id: string
          control_chain_json?: Json
          last_refreshed?: string | null
          shareholder_breakdown_json?: Json
          siblings_json?: Json
        }
        Update: {
          company_id?: string
          control_chain_json?: Json
          last_refreshed?: string | null
          shareholder_breakdown_json?: Json
          siblings_json?: Json
        }
        Relationships: []
      }
      company_identifier_conflicts: {
        Row: {
          attempted_company_id: string | null
          confidence_score: number | null
          created_at: string | null
          existing_company_id: string | null
          existing_company_name: string | null
          id: string
          identifier_type: string
          identifier_value: string
          incoming_company_name: string | null
          resolved: boolean | null
          resolved_at: string | null
          resolved_by: string | null
        }
        Insert: {
          attempted_company_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          existing_company_id?: string | null
          existing_company_name?: string | null
          id?: string
          identifier_type: string
          identifier_value: string
          incoming_company_name?: string | null
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Update: {
          attempted_company_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          existing_company_id?: string | null
          existing_company_name?: string | null
          id?: string
          identifier_type?: string
          identifier_value?: string
          incoming_company_name?: string | null
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_identifier_conflicts_existing_company_id_fkey"
            columns: ["existing_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_identifier_conflicts_existing_company_id_fkey"
            columns: ["existing_company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_institutional_holders: {
        Row: {
          cik: string | null
          company_id: string
          created_at: string
          holder_name: string
          id: string
          percent_outstanding: number | null
          position_value: number | null
          reported_at: string | null
          shares: number | null
          source: string
        }
        Insert: {
          cik?: string | null
          company_id: string
          created_at?: string
          holder_name: string
          id?: string
          percent_outstanding?: number | null
          position_value?: number | null
          reported_at?: string | null
          shares?: number | null
          source?: string
        }
        Update: {
          cik?: string | null
          company_id?: string
          created_at?: string
          holder_name?: string
          id?: string
          percent_outstanding?: number | null
          position_value?: number | null
          reported_at?: string | null
          shares?: number | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_institutional_holders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_institutional_holders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_key_people: {
        Row: {
          company_id: string
          created_at: string | null
          effective_from: string | null
          effective_to: string | null
          id: string
          is_current: boolean | null
          name: string
          source: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          company_id: string
          created_at?: string | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          is_current?: boolean | null
          name: string
          source?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          is_current?: boolean | null
          name?: string
          source?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_key_people_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_key_people_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_ownership: {
        Row: {
          child_brand_id: string | null
          child_company_id: string | null
          confidence: number | null
          created_at: string | null
          effective_from: string | null
          effective_to: string | null
          id: string
          is_current: boolean | null
          is_validated: boolean | null
          last_verified: string | null
          last_verified_at: string | null
          parent_company_id: string | null
          parent_name: string
          relationship: string | null
          relationship_role:
            | Database["public"]["Enums"]["ownership_role"]
            | null
          relationship_type: string | null
          source: string
          source_ref: string | null
          source_url: string | null
        }
        Insert: {
          child_brand_id?: string | null
          child_company_id?: string | null
          confidence?: number | null
          created_at?: string | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          is_current?: boolean | null
          is_validated?: boolean | null
          last_verified?: string | null
          last_verified_at?: string | null
          parent_company_id?: string | null
          parent_name: string
          relationship?: string | null
          relationship_role?:
            | Database["public"]["Enums"]["ownership_role"]
            | null
          relationship_type?: string | null
          source: string
          source_ref?: string | null
          source_url?: string | null
        }
        Update: {
          child_brand_id?: string | null
          child_company_id?: string | null
          confidence?: number | null
          created_at?: string | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          is_current?: boolean | null
          is_validated?: boolean | null
          last_verified?: string | null
          last_verified_at?: string | null
          parent_company_id?: string | null
          parent_name?: string
          relationship?: string | null
          relationship_role?:
            | Database["public"]["Enums"]["ownership_role"]
            | null
          relationship_type?: string | null
          source?: string
          source_ref?: string | null
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["child_brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_company_id_fkey"
            columns: ["child_company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_company_id_fkey"
            columns: ["child_company_id"]
            isOneToOne: true
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_co_parent_company"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_co_parent_company"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_ownership_details: {
        Row: {
          as_of: string | null
          company_id: string
          confidence: number | null
          created_at: string | null
          description: string | null
          id: string
          owner_name: string | null
          owner_type: string
          percent_owned: number | null
          source: string
          source_url: string | null
          updated_at: string | null
        }
        Insert: {
          as_of?: string | null
          company_id: string
          confidence?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          owner_name?: string | null
          owner_type: string
          percent_owned?: number | null
          source: string
          source_url?: string | null
          updated_at?: string | null
        }
        Update: {
          as_of?: string | null
          company_id?: string
          confidence?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          owner_name?: string | null
          owner_type?: string
          percent_owned?: number | null
          source?: string
          source_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_ownership_details_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_details_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_people: {
        Row: {
          company_id: string
          confidence: number | null
          created_at: string | null
          id: string
          image_file: string | null
          image_url: string | null
          last_verified_at: string | null
          person_name: string
          person_qid: string | null
          role: string
          source: string
          source_name: string | null
          source_ref: string | null
          wikipedia_url: string | null
        }
        Insert: {
          company_id: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          image_file?: string | null
          image_url?: string | null
          last_verified_at?: string | null
          person_name: string
          person_qid?: string | null
          role: string
          source: string
          source_name?: string | null
          source_ref?: string | null
          wikipedia_url?: string | null
        }
        Update: {
          company_id?: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          image_file?: string | null
          image_url?: string | null
          last_verified_at?: string | null
          person_name?: string
          person_qid?: string | null
          role?: string
          source?: string
          source_name?: string | null
          source_ref?: string | null
          wikipedia_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_people_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_people_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      company_relations: {
        Row: {
          as_of: string | null
          child_id: string
          confidence: number | null
          created_at: string | null
          parent_id: string
          percent_owned: number | null
          relation: string
          source: string
        }
        Insert: {
          as_of?: string | null
          child_id: string
          confidence?: number | null
          created_at?: string | null
          parent_id: string
          percent_owned?: number | null
          relation: string
          source: string
        }
        Update: {
          as_of?: string | null
          child_id?: string
          confidence?: number | null
          created_at?: string | null
          parent_id?: string
          percent_owned?: number | null
          relation?: string
          source?: string
        }
        Relationships: []
      }
      company_shareholders: {
        Row: {
          as_of: string | null
          company_id: string
          created_at: string | null
          directory_id: string | null
          holder_name: string
          holder_name_raw: string | null
          holder_type: string
          holder_url: string | null
          holder_wikidata_qid: string | null
          id: string
          is_asset_manager: boolean | null
          logo_url: string | null
          ownership_percentage: number | null
          pct: number
          percent_owned: number | null
          source: string
          source_name: string | null
          source_url: string | null
          wikipedia_url: string | null
        }
        Insert: {
          as_of?: string | null
          company_id: string
          created_at?: string | null
          directory_id?: string | null
          holder_name: string
          holder_name_raw?: string | null
          holder_type: string
          holder_url?: string | null
          holder_wikidata_qid?: string | null
          id?: string
          is_asset_manager?: boolean | null
          logo_url?: string | null
          ownership_percentage?: number | null
          pct: number
          percent_owned?: number | null
          source: string
          source_name?: string | null
          source_url?: string | null
          wikipedia_url?: string | null
        }
        Update: {
          as_of?: string | null
          company_id?: string
          created_at?: string | null
          directory_id?: string | null
          holder_name?: string
          holder_name_raw?: string | null
          holder_type?: string
          holder_url?: string | null
          holder_wikidata_qid?: string | null
          id?: string
          is_asset_manager?: boolean | null
          logo_url?: string | null
          ownership_percentage?: number | null
          pct?: number
          percent_owned?: number | null
          source?: string
          source_name?: string | null
          source_url?: string | null
          wikipedia_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_shareholder_directory"
            columns: ["directory_id"]
            isOneToOne: false
            referencedRelation: "shareholders_directory"
            referencedColumns: ["id"]
          },
        ]
      }
      company_valuation: {
        Row: {
          as_of_date: string
          company_id: string
          created_at: string | null
          currency: string
          id: string
          metric: string
          source: string
          source_ref: string | null
          value_numeric: number | null
        }
        Insert: {
          as_of_date: string
          company_id: string
          created_at?: string | null
          currency?: string
          id?: string
          metric: string
          source: string
          source_ref?: string | null
          value_numeric?: number | null
        }
        Update: {
          as_of_date?: string
          company_id?: string
          created_at?: string | null
          currency?: string
          id?: string
          metric?: string
          source?: string
          source_ref?: string | null
          value_numeric?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "company_valuation_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_valuation_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_daily_snapshots: {
        Row: {
          active_count: number
          brand_linked_pct: number
          brands_checked_24h: number
          brands_checked_30d: number
          brands_checked_7d: number
          company_linked_pct: number
          created_at: string
          hot_count: number
          id: string
          never_checked_count: number
          quiet_count: number
          snapshot_date: string
          stale_count: number
          total_active_brands: number
          total_products: number
        }
        Insert: {
          active_count?: number
          brand_linked_pct?: number
          brands_checked_24h?: number
          brands_checked_30d?: number
          brands_checked_7d?: number
          company_linked_pct?: number
          created_at?: string
          hot_count?: number
          id?: string
          never_checked_count?: number
          quiet_count?: number
          snapshot_date?: string
          stale_count?: number
          total_active_brands?: number
          total_products?: number
        }
        Update: {
          active_count?: number
          brand_linked_pct?: number
          brands_checked_24h?: number
          brands_checked_30d?: number
          brands_checked_7d?: number
          company_linked_pct?: number
          created_at?: string
          hot_count?: number
          id?: string
          never_checked_count?: number
          quiet_count?: number
          snapshot_date?: string
          stale_count?: number
          total_active_brands?: number
          total_products?: number
        }
        Relationships: []
      }
      coverage_requests: {
        Row: {
          barcode: string | null
          brand_id: string | null
          brand_name: string | null
          created_at: string
          id: string
          reason: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          barcode?: string | null
          brand_id?: string | null
          brand_name?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          barcode?: string | null
          brand_id?: string | null
          brand_name?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      cron_runs: {
        Row: {
          fn: string
          last_run: string
        }
        Insert: {
          fn: string
          last_run?: string
        }
        Update: {
          fn?: string
          last_run?: string
        }
        Relationships: []
      }
      data_quality_log: {
        Row: {
          action: string
          count: number | null
          details: Json | null
          entity_id: string | null
          entity_type: string | null
          id: string
          timestamp: string | null
        }
        Insert: {
          action: string
          count?: number | null
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          timestamp?: string | null
        }
        Update: {
          action?: string
          count?: number | null
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          timestamp?: string | null
        }
        Relationships: []
      }
      data_quality_metrics: {
        Row: {
          checked_at: string | null
          entity_id: string | null
          entity_type: string
          id: string
          issues: Json | null
          metric_name: string
          recommendations: Json | null
          score: number | null
          status: string | null
        }
        Insert: {
          checked_at?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          issues?: Json | null
          metric_name: string
          recommendations?: Json | null
          score?: number | null
          status?: string | null
        }
        Update: {
          checked_at?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          issues?: Json | null
          metric_name?: string
          recommendations?: Json | null
          score?: number | null
          status?: string | null
        }
        Relationships: []
      }
      enrichment_runs: {
        Row: {
          brand_id: string | null
          created_at: string
          duration_ms: number | null
          error: string | null
          finished_at: string | null
          id: string
          rows_written: number | null
          started_at: string
          status: string
          task: string
        }
        Insert: {
          brand_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          rows_written?: number | null
          started_at?: string
          status: string
          task: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          rows_written?: number | null
          started_at?: string
          status?: string
          task?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "enrichment_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      event_disputes: {
        Row: {
          admin_notes: string | null
          brand_id: string
          created_at: string | null
          description: string | null
          dispute_type: string
          email: string | null
          event_id: string
          id: string
          resolved_at: string | null
          status: string | null
          supporting_url: string | null
        }
        Insert: {
          admin_notes?: string | null
          brand_id: string
          created_at?: string | null
          description?: string | null
          dispute_type: string
          email?: string | null
          event_id: string
          id?: string
          resolved_at?: string | null
          status?: string | null
          supporting_url?: string | null
        }
        Update: {
          admin_notes?: string | null
          brand_id?: string
          created_at?: string | null
          description?: string | null
          dispute_type?: string
          email?: string | null
          event_id?: string
          id?: string
          resolved_at?: string | null
          status?: string | null
          supporting_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "event_disputes_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_disputes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      event_rules: {
        Row: {
          category_code: string
          created_at: string
          enabled: boolean
          id: string
          match_type: string
          notes: string | null
          pattern: string
          priority: number
          updated_at: string
        }
        Insert: {
          category_code: string
          created_at?: string
          enabled?: boolean
          id?: string
          match_type: string
          notes?: string | null
          pattern: string
          priority?: number
          updated_at?: string
        }
        Update: {
          category_code?: string
          created_at?: string
          enabled?: boolean
          id?: string
          match_type?: string
          notes?: string | null
          pattern?: string
          priority?: number
          updated_at?: string
        }
        Relationships: []
      }
      event_sources: {
        Row: {
          ai_model_version: string | null
          ai_summary: string | null
          ai_summary_updated_at: string | null
          archive_url: string | null
          article_snippet: string | null
          canonical_url: string | null
          canonical_url_hash: string | null
          created_at: string
          credibility_tier: string | null
          day_bucket: string | null
          domain_kind: string | null
          domain_owner: string | null
          event_id: string
          evidence_status: string | null
          id: string
          is_generic: boolean | null
          is_primary: boolean | null
          link_kind: Database["public"]["Enums"]["link_kind"] | null
          owner_domain: string | null
          quote: string | null
          registrable_domain: string | null
          source_date: string | null
          source_name: string
          source_url: string | null
          title: string | null
          title_fp: string | null
        }
        Insert: {
          ai_model_version?: string | null
          ai_summary?: string | null
          ai_summary_updated_at?: string | null
          archive_url?: string | null
          article_snippet?: string | null
          canonical_url?: string | null
          canonical_url_hash?: string | null
          created_at?: string
          credibility_tier?: string | null
          day_bucket?: string | null
          domain_kind?: string | null
          domain_owner?: string | null
          event_id: string
          evidence_status?: string | null
          id?: string
          is_generic?: boolean | null
          is_primary?: boolean | null
          link_kind?: Database["public"]["Enums"]["link_kind"] | null
          owner_domain?: string | null
          quote?: string | null
          registrable_domain?: string | null
          source_date?: string | null
          source_name: string
          source_url?: string | null
          title?: string | null
          title_fp?: string | null
        }
        Update: {
          ai_model_version?: string | null
          ai_summary?: string | null
          ai_summary_updated_at?: string | null
          archive_url?: string | null
          article_snippet?: string | null
          canonical_url?: string | null
          canonical_url_hash?: string | null
          created_at?: string
          credibility_tier?: string | null
          day_bucket?: string | null
          domain_kind?: string | null
          domain_owner?: string | null
          event_id?: string
          evidence_status?: string | null
          id?: string
          is_generic?: boolean | null
          is_primary?: boolean | null
          link_kind?: Database["public"]["Enums"]["link_kind"] | null
          owner_domain?: string | null
          quote?: string | null
          registrable_domain?: string | null
          source_date?: string | null
          source_name?: string
          source_url?: string | null
          title?: string | null
          title_fp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      event_summaries: {
        Row: {
          created_at: string
          event_id: string
          id: string
          summary: Json
          tokens_in: number | null
          tokens_out: number | null
        }
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          summary: Json
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          summary?: Json
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "fk_event"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      event_votes: {
        Row: {
          created_at: string | null
          event_id: string
          user_id: string
          vote: number
          vote_id: string
          vote_reason: string | null
        }
        Insert: {
          created_at?: string | null
          event_id: string
          user_id: string
          vote: number
          vote_id?: string
          vote_reason?: string | null
        }
        Update: {
          created_at?: string | null
          event_id?: string
          user_id?: string
          vote?: number
          vote_id?: string
          vote_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_votes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      evidence_resolution_runs: {
        Row: {
          failed: number
          finished_at: string | null
          id: number
          mode: string
          notes: Json | null
          processed: number
          resolved: number
          skipped: number
          started_at: string
        }
        Insert: {
          failed?: number
          finished_at?: string | null
          id?: number
          mode: string
          notes?: Json | null
          processed?: number
          resolved?: number
          skipped?: number
          started_at?: string
        }
        Update: {
          failed?: number
          finished_at?: string | null
          id?: number
          mode?: string
          notes?: Json | null
          processed?: number
          resolved?: number
          skipped?: number
          started_at?: string
        }
        Relationships: []
      }
      fn_call_log: {
        Row: {
          created_at: string
          fn: string
          id: string
          requester_ip: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          fn: string
          id?: string
          requester_ip?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          fn?: string
          id?: string
          requester_ip?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      fuzzy_alias_review: {
        Row: {
          created_at: string
          external_name: string
          id: string
          matched_brand_id: string
          matched_brand_name: string | null
          reviewed_at: string | null
          similarity_score: number | null
          source: string
          status: string
        }
        Insert: {
          created_at?: string
          external_name: string
          id?: string
          matched_brand_id: string
          matched_brand_name?: string | null
          reviewed_at?: string | null
          similarity_score?: number | null
          source?: string
          status?: string
        }
        Update: {
          created_at?: string
          external_name?: string
          id?: string
          matched_brand_id?: string
          matched_brand_name?: string | null
          reviewed_at?: string | null
          similarity_score?: number | null
          source?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "fuzzy_alias_review_matched_brand_id_fkey"
            columns: ["matched_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      gs1_prefix_registry: {
        Row: {
          company_name: string
          country: string | null
          created_at: string
          prefix: string
          source: string | null
        }
        Insert: {
          company_name: string
          country?: string | null
          created_at?: string
          prefix: string
          source?: string | null
        }
        Update: {
          company_name?: string
          country?: string | null
          created_at?: string
          prefix?: string
          source?: string | null
        }
        Relationships: []
      }
      health_check_results: {
        Row: {
          checked_at: string | null
          critical_entities: number | null
          healthy_entities: number | null
          id: string
          overall_score: number | null
          priority_fixes: Json | null
          total_entities: number | null
          trending: string | null
          warning_entities: number | null
        }
        Insert: {
          checked_at?: string | null
          critical_entities?: number | null
          healthy_entities?: number | null
          id?: string
          overall_score?: number | null
          priority_fixes?: Json | null
          total_entities?: number | null
          trending?: string | null
          warning_entities?: number | null
        }
        Update: {
          checked_at?: string | null
          critical_entities?: number | null
          healthy_entities?: number | null
          id?: string
          overall_score?: number | null
          priority_fixes?: Json | null
          total_entities?: number | null
          trending?: string | null
          warning_entities?: number | null
        }
        Relationships: []
      }
      ingest_runs: {
        Row: {
          brand_id: string
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          id: string
          new_events: number | null
          slot_start: string
          status: string
        }
        Insert: {
          brand_id: string
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          new_events?: number | null
          slot_start: string
          status: string
        }
        Update: {
          brand_id?: string
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          new_events?: number | null
          slot_start?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "ingest_runs_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      job_anomalies: {
        Row: {
          brand_id: string
          category: string
          created_at: string
          delta: number
          id: string
          job_run_id: string
        }
        Insert: {
          brand_id: string
          category: string
          created_at?: string
          delta: number
          id?: string
          job_run_id: string
        }
        Update: {
          brand_id?: string
          category?: string
          created_at?: string
          delta?: number
          id?: string
          job_run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "job_anomalies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_anomalies_job_run_id_fkey"
            columns: ["job_run_id"]
            isOneToOne: false
            referencedRelation: "job_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_runs: {
        Row: {
          anomalies_count: number
          details: Json | null
          duration_ms: number | null
          error_count: number
          finished_at: string | null
          id: string
          job_name: string
          mode: string
          started_at: string
          status: string
          success_count: number
          user_id: string | null
        }
        Insert: {
          anomalies_count?: number
          details?: Json | null
          duration_ms?: number | null
          error_count?: number
          finished_at?: string | null
          id?: string
          job_name: string
          mode: string
          started_at?: string
          status?: string
          success_count?: number
          user_id?: string | null
        }
        Update: {
          anomalies_count?: number
          details?: Json | null
          duration_ms?: number | null
          error_count?: number
          finished_at?: string | null
          id?: string
          job_name?: string
          mode?: string
          started_at?: string
          status?: string
          success_count?: number
          user_id?: string | null
        }
        Relationships: []
      }
      jobs: {
        Row: {
          attempts: number
          coalesce_key: string | null
          created_at: string
          id: string
          last_error: string | null
          locked_at: string | null
          locked_by: string | null
          not_before: string
          payload: Json
          stage: string
        }
        Insert: {
          attempts?: number
          coalesce_key?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          locked_by?: string | null
          not_before?: string
          payload?: Json
          stage: string
        }
        Update: {
          attempts?: number
          coalesce_key?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          locked_by?: string | null
          not_before?: string
          payload?: Json
          stage?: string
        }
        Relationships: []
      }
      jobs_dead: {
        Row: {
          attempts: number
          id: string
          last_error: string | null
          moved_to_dead_at: string
          original_created_at: string | null
          payload: Json
          stage: string
        }
        Insert: {
          attempts: number
          id: string
          last_error?: string | null
          moved_to_dead_at?: string
          original_created_at?: string | null
          payload: Json
          stage: string
        }
        Update: {
          attempts?: number
          id?: string
          last_error?: string | null
          moved_to_dead_at?: string
          original_created_at?: string | null
          payload?: Json
          stage?: string
        }
        Relationships: []
      }
      moderation_config: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      news_orgs: {
        Row: {
          domain: string
          kind: string
          owner: string
          updated_at: string
        }
        Insert: {
          domain: string
          kind?: string
          owner: string
          updated_at?: string
        }
        Update: {
          domain?: string
          kind?: string
          owner?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_log: {
        Row: {
          brand_id: string
          category: string
          delta: number | null
          error: string | null
          id: string
          sent_at: string | null
          sent_day: string | null
          success: boolean | null
          user_id: string
        }
        Insert: {
          brand_id: string
          category: string
          delta?: number | null
          error?: string | null
          id?: string
          sent_at?: string | null
          sent_day?: string | null
          success?: boolean | null
          user_id: string
        }
        Update: {
          brand_id?: string
          category?: string
          delta?: number | null
          error?: string | null
          id?: string
          sent_at?: string | null
          sent_day?: string | null
          success?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      person_ratings: {
        Row: {
          category: string
          context_note: string | null
          created_at: string
          evidence_url: string | null
          id: string
          ip_hash: string | null
          person_id: string
          score: number
          ua_hash: string | null
          updated_at: string
          user_id: string
          weight: number
        }
        Insert: {
          category: string
          context_note?: string | null
          created_at?: string
          evidence_url?: string | null
          id?: string
          ip_hash?: string | null
          person_id: string
          score: number
          ua_hash?: string | null
          updated_at?: string
          user_id: string
          weight?: number
        }
        Update: {
          category?: string
          context_note?: string | null
          created_at?: string
          evidence_url?: string | null
          id?: string
          ip_hash?: string | null
          person_id?: string
          score?: number
          ua_hash?: string | null
          updated_at?: string
          user_id?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "person_ratings_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "company_people"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_brands: {
        Row: {
          brand_id: string
        }
        Insert: {
          brand_id: string
        }
        Update: {
          brand_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "pilot_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      processing_queue: {
        Row: {
          brand_id: string
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: number
          priority: number
          process_type: string
          scheduled_for: string
          started_at: string | null
          status: string
        }
        Insert: {
          brand_id: string
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: number
          priority?: number
          process_type?: string
          scheduled_for?: string
          started_at?: string | null
          status?: string
        }
        Update: {
          brand_id?: string
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: number
          priority?: number
          process_type?: string
          scheduled_for?: string
          started_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "processing_queue_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      product_claim_votes: {
        Row: {
          claim_id: string
          created_at: string
          user_id: string
          vote: number
        }
        Insert: {
          claim_id: string
          created_at?: string
          user_id: string
          vote: number
        }
        Update: {
          claim_id?: string
          created_at?: string
          user_id?: string
          vote?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_claim_votes_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "product_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claim_votes_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "product_claims_moderator"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claim_votes_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "product_claims_moderator_base"
            referencedColumns: ["id"]
          },
        ]
      }
      product_claims: {
        Row: {
          barcode_ean13: string
          claimed_brand_id: string
          confidence: number
          created_at: string
          created_by: string | null
          id: string
          moderated_at: string | null
          moderated_by: string | null
          product_name: string | null
          rejection_reason: string | null
          source_hint: string | null
          status: Database["public"]["Enums"]["submission_status"]
        }
        Insert: {
          barcode_ean13: string
          claimed_brand_id: string
          confidence?: number
          created_at?: string
          created_by?: string | null
          id?: string
          moderated_at?: string | null
          moderated_by?: string | null
          product_name?: string | null
          rejection_reason?: string | null
          source_hint?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
        }
        Update: {
          barcode_ean13?: string
          claimed_brand_id?: string
          confidence?: number
          created_at?: string
          created_by?: string | null
          id?: string
          moderated_at?: string | null
          moderated_by?: string | null
          product_name?: string | null
          rejection_reason?: string | null
          source_hint?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
        }
        Relationships: [
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          barcode: string
          brand_id: string | null
          cache_expires_at: string | null
          category: string | null
          community_submitted: boolean
          confidence_score: number | null
          created_at: string
          data_source: string | null
          id: string
          image_url: string | null
          metadata: Json | null
          name: string
          review_status: string
          source: string | null
          submission_photo_url: string | null
          submitted_by: string | null
          upc_type: string | null
          updated_at: string
          valid_checksum: boolean | null
        }
        Insert: {
          barcode: string
          brand_id?: string | null
          cache_expires_at?: string | null
          category?: string | null
          community_submitted?: boolean
          confidence_score?: number | null
          created_at?: string
          data_source?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          name: string
          review_status?: string
          source?: string | null
          submission_photo_url?: string | null
          submitted_by?: string | null
          upc_type?: string | null
          updated_at?: string
          valid_checksum?: boolean | null
        }
        Update: {
          barcode?: string
          brand_id?: string | null
          cache_expires_at?: string | null
          category?: string | null
          community_submitted?: boolean
          confidence_score?: number | null
          created_at?: string
          data_source?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          name?: string
          review_status?: string
          source?: string | null
          submission_photo_url?: string | null
          submitted_by?: string | null
          upc_type?: string | null
          updated_at?: string
          valid_checksum?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          onboarding_complete: boolean
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id: string
          onboarding_complete?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          onboarding_complete?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      push_key_versions: {
        Row: {
          active: boolean
          created_at: string
          enc_key: string
          id: string
          key_alias: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          enc_key: string
          id?: string
          key_alias: string
        }
        Update: {
          active?: boolean
          created_at?: string
          enc_key?: string
          id?: string
          key_alias?: string
        }
        Relationships: []
      }
      regulatory_match_review: {
        Row: {
          created_at: string | null
          firm_name: string
          id: string
          match_confidence: string
          matched_via: string | null
          normalized_firm: string
          raw_data: Json | null
          record_date: string | null
          record_title: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          similarity_score: number | null
          source_adapter: string
          source_record_id: string
          status: string
          suggested_brand_id: string | null
          suggested_brand_name: string | null
        }
        Insert: {
          created_at?: string | null
          firm_name: string
          id?: string
          match_confidence: string
          matched_via?: string | null
          normalized_firm: string
          raw_data?: Json | null
          record_date?: string | null
          record_title?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          similarity_score?: number | null
          source_adapter: string
          source_record_id: string
          status?: string
          suggested_brand_id?: string | null
          suggested_brand_name?: string | null
        }
        Update: {
          created_at?: string | null
          firm_name?: string
          id?: string
          match_confidence?: string
          matched_via?: string | null
          normalized_firm?: string
          raw_data?: Json | null
          record_date?: string | null
          record_title?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          similarity_score?: number | null
          source_adapter?: string
          source_record_id?: string
          status?: string
          suggested_brand_id?: string | null
          suggested_brand_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "regulatory_match_review_suggested_brand_id_fkey"
            columns: ["suggested_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      rejected_entities: {
        Row: {
          created_at: string
          entity_name: string
          entity_type: string
          id: string
          rejection_reason: string
          source_id: string | null
          source_table: string | null
        }
        Insert: {
          created_at?: string
          entity_name: string
          entity_type: string
          id?: string
          rejection_reason: string
          source_id?: string | null
          source_table?: string | null
        }
        Update: {
          created_at?: string
          entity_name?: string
          entity_type?: string
          id?: string
          rejection_reason?: string
          source_id?: string | null
          source_table?: string | null
        }
        Relationships: []
      }
      reservoir_adjustments: {
        Row: {
          adjustment: number
          brand_id: string
          computed_at: string
          id: string
          signals_used: Json
        }
        Insert: {
          adjustment?: number
          brand_id: string
          computed_at?: string
          id?: string
          signals_used?: Json
        }
        Update: {
          adjustment?: number
          brand_id?: string
          computed_at?: string
          id?: string
          signals_used?: Json
        }
        Relationships: [
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_adjustments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      reservoir_signals: {
        Row: {
          brand_id: string | null
          category: string | null
          confidence: number
          created_at: string
          dimension: string
          evidence_count: number
          id: string
          last_seen: string
          signal_type: string
          weight: number
        }
        Insert: {
          brand_id?: string | null
          category?: string | null
          confidence?: number
          created_at?: string
          dimension: string
          evidence_count?: number
          id?: string
          last_seen?: string
          signal_type: string
          weight?: number
        }
        Update: {
          brand_id?: string | null
          category?: string | null
          confidence?: number
          created_at?: string
          dimension?: string
          evidence_count?: number
          id?: string
          last_seen?: string
          signal_type?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "reservoir_signals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      rss_feeds: {
        Row: {
          category_hint: string | null
          country: string | null
          created_at: string
          credibility_tier: string
          enabled: boolean
          etag: string | null
          id: string
          language: string | null
          last_fetched_at: string | null
          last_modified: string | null
          parser: string | null
          source_name: string
          updated_at: string
          url: string
        }
        Insert: {
          category_hint?: string | null
          country?: string | null
          created_at?: string
          credibility_tier?: string
          enabled?: boolean
          etag?: string | null
          id?: string
          language?: string | null
          last_fetched_at?: string | null
          last_modified?: string | null
          parser?: string | null
          source_name: string
          updated_at?: string
          url: string
        }
        Update: {
          category_hint?: string | null
          country?: string | null
          created_at?: string
          credibility_tier?: string
          enabled?: boolean
          etag?: string | null
          id?: string
          language?: string | null
          last_fetched_at?: string | null
          last_modified?: string | null
          parser?: string | null
          source_name?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      rss_items: {
        Row: {
          created_at: string
          feed_id: string
          id: string
          published_at: string | null
          raw_text: string | null
          status: string
          summary: string | null
          title: string
          url: string
        }
        Insert: {
          created_at?: string
          feed_id: string
          id?: string
          published_at?: string | null
          raw_text?: string | null
          status?: string
          summary?: string | null
          title: string
          url: string
        }
        Update: {
          created_at?: string
          feed_id?: string
          id?: string
          published_at?: string | null
          raw_text?: string | null
          status?: string
          summary?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "rss_items_feed_id_fkey"
            columns: ["feed_id"]
            isOneToOne: false
            referencedRelation: "rss_feeds"
            referencedColumns: ["id"]
          },
        ]
      }
      score_runs: {
        Row: {
          brands_updated: number
          details: Json | null
          events_count: number
          finished_at: string | null
          id: string
          started_at: string
          status: string
        }
        Insert: {
          brands_updated?: number
          details?: Json | null
          events_count?: number
          finished_at?: string | null
          id?: string
          started_at?: string
          status?: string
        }
        Update: {
          brands_updated?: number
          details?: Json | null
          events_count?: number
          finished_at?: string | null
          id?: string
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      scoring_caps: {
        Row: {
          description: string | null
          key: string
          updated_at: string | null
          value: number
        }
        Insert: {
          description?: string | null
          key: string
          updated_at?: string | null
          value: number
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string | null
          value?: number
        }
        Relationships: []
      }
      scoring_switches: {
        Row: {
          description: string | null
          enabled: boolean
          key: string
          updated_at: string
        }
        Insert: {
          description?: string | null
          enabled?: boolean
          key: string
          updated_at?: string
        }
        Update: {
          description?: string | null
          enabled?: boolean
          key?: string
          updated_at?: string
        }
        Relationships: []
      }
      scoring_weights: {
        Row: {
          description: string | null
          key: string
          updated_at: string | null
          value: number
        }
        Insert: {
          description?: string | null
          key: string
          updated_at?: string | null
          value: number
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string | null
          value?: number
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          accessed_at: string
          accessor_id: string | null
          accessor_role: string
          action: string
          details: Json | null
          id: string
          ip_address: string | null
          record_id: string | null
          table_name: string
        }
        Insert: {
          accessed_at?: string
          accessor_id?: string | null
          accessor_role: string
          action: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          accessed_at?: string
          accessor_id?: string | null
          accessor_role?: string
          action?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      seeding_errors: {
        Row: {
          created_at: string | null
          id: string
          message: string
          ref: string | null
          run_id: string | null
          step: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          ref?: string | null
          run_id?: string | null
          step: string
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          ref?: string | null
          run_id?: string | null
          step?: string
        }
        Relationships: [
          {
            foreignKeyName: "seeding_errors_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "seeding_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      seeding_runs: {
        Row: {
          error_message: string | null
          failed: number | null
          finished_at: string | null
          id: string
          merged: number | null
          meta: Json | null
          mode: string
          queued: number | null
          staged: number | null
          started_at: string | null
        }
        Insert: {
          error_message?: string | null
          failed?: number | null
          finished_at?: string | null
          id?: string
          merged?: number | null
          meta?: Json | null
          mode: string
          queued?: number | null
          staged?: number | null
          started_at?: string | null
        }
        Update: {
          error_message?: string | null
          failed?: number | null
          finished_at?: string | null
          id?: string
          merged?: number | null
          meta?: Json | null
          mode?: string
          queued?: number | null
          staged?: number | null
          started_at?: string | null
        }
        Relationships: []
      }
      shareholders_directory: {
        Row: {
          display_name: string
          id: string
          last_verified: string | null
          logo_url: string | null
          official_url: string | null
          wikidata_qid: string | null
          wikipedia_url: string | null
        }
        Insert: {
          display_name: string
          id?: string
          last_verified?: string | null
          logo_url?: string | null
          official_url?: string | null
          wikidata_qid?: string | null
          wikipedia_url?: string | null
        }
        Update: {
          display_name?: string
          id?: string
          last_verified?: string | null
          logo_url?: string | null
          official_url?: string | null
          wikidata_qid?: string | null
          wikipedia_url?: string | null
        }
        Relationships: []
      }
      source_credibility: {
        Row: {
          base_credibility: number
          created_at: string
          dynamic_adjustment: number | null
          id: string
          notes: string | null
          source_name: string
          updated_at: string
        }
        Insert: {
          base_credibility: number
          created_at?: string
          dynamic_adjustment?: number | null
          id?: string
          notes?: string | null
          source_name: string
          updated_at?: string
        }
        Update: {
          base_credibility?: number
          created_at?: string
          dynamic_adjustment?: number | null
          id?: string
          notes?: string | null
          source_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      staging_products: {
        Row: {
          barcode: string
          brand_label: string | null
          category: string | null
          content_hash: string | null
          created_at: string | null
          id: string
          inserted_at: string | null
          product_name: string | null
          source: string | null
        }
        Insert: {
          barcode: string
          brand_label?: string | null
          category?: string | null
          content_hash?: string | null
          created_at?: string | null
          id?: string
          inserted_at?: string | null
          product_name?: string | null
          source?: string | null
        }
        Update: {
          barcode?: string
          brand_label?: string | null
          category?: string | null
          content_hash?: string | null
          created_at?: string | null
          id?: string
          inserted_at?: string | null
          product_name?: string | null
          source?: string | null
        }
        Relationships: []
      }
      stripe_customers: {
        Row: {
          created_at: string
          stripe_customer_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          stripe_customer_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          stripe_customer_id?: string
          user_id?: string
        }
        Relationships: []
      }
      stripe_events: {
        Row: {
          id: string
          received_at: string
        }
        Insert: {
          id: string
          received_at?: string
        }
        Update: {
          id?: string
          received_at?: string
        }
        Relationships: []
      }
      subcategory_fallbacks: {
        Row: {
          allowed_fallback_subcategory: string
          source_subcategory: string
        }
        Insert: {
          allowed_fallback_subcategory: string
          source_subcategory: string
        }
        Update: {
          allowed_fallback_subcategory?: string
          source_subcategory?: string
        }
        Relationships: []
      }
      unknown_barcodes: {
        Row: {
          barcode: string
          first_seen_at: string
          id: string
          last_seen_at: string
          metadata: Json | null
          normalized_barcode: string
          resolved_product_id: string | null
          scan_count: number
          status: string
          user_agent: string | null
        }
        Insert: {
          barcode: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          metadata?: Json | null
          normalized_barcode?: string
          resolved_product_id?: string | null
          scan_count?: number
          status?: string
          user_agent?: string | null
        }
        Update: {
          barcode?: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          metadata?: Json | null
          normalized_barcode?: string
          resolved_product_id?: string | null
          scan_count?: number
          status?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "unknown_barcodes_resolved_product_id_fkey"
            columns: ["resolved_product_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "unknown_barcodes_resolved_product_id_fkey"
            columns: ["resolved_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      unknown_products: {
        Row: {
          barcode: string
          first_seen: string | null
          last_seen: string | null
          seen_count: number | null
        }
        Insert: {
          barcode: string
          first_seen?: string | null
          last_seen?: string | null
          seen_count?: number | null
        }
        Update: {
          barcode?: string
          first_seen?: string | null
          last_seen?: string | null
          seen_count?: number | null
        }
        Relationships: []
      }
      user_billing: {
        Row: {
          current_period_end: string | null
          product_id: string | null
          status: string | null
          stripe_customer_id: string
          stripe_subscription_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          current_period_end?: string | null
          product_id?: string | null
          status?: string | null
          stripe_customer_id: string
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          current_period_end?: string | null
          product_id?: string | null
          status?: string | null
          stripe_customer_id?: string
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_follows: {
        Row: {
          brand_id: string
          created_at: string | null
          notifications_enabled: boolean
          user_id: string
        }
        Insert: {
          brand_id: string
          created_at?: string | null
          notifications_enabled?: boolean
          user_id: string
        }
        Update: {
          brand_id?: string
          created_at?: string | null
          notifications_enabled?: boolean
          user_id?: string
        }
        Relationships: []
      }
      user_plans: {
        Row: {
          created_at: string | null
          plan: string
          scans_per_month: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          plan: string
          scans_per_month: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          plan?: string
          scans_per_month?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          created_at: string
          digest_time: string | null
          exclude_same_parent: boolean
          id: string
          muted_categories: string[]
          notification_mode: string | null
          political_alignment: string | null
          region: string | null
          updated_at: string
          user_id: string
          value_environment: number | null
          value_labor: number | null
          value_political_alignment: number
          value_political_intensity: number
          value_politics: number | null
          value_social: number | null
          value_weights: Json | null
          zip_code: string | null
        }
        Insert: {
          created_at?: string
          digest_time?: string | null
          exclude_same_parent?: boolean
          id?: string
          muted_categories?: string[]
          notification_mode?: string | null
          political_alignment?: string | null
          region?: string | null
          updated_at?: string
          user_id: string
          value_environment?: number | null
          value_labor?: number | null
          value_political_alignment?: number
          value_political_intensity?: number
          value_politics?: number | null
          value_social?: number | null
          value_weights?: Json | null
          zip_code?: string | null
        }
        Update: {
          created_at?: string
          digest_time?: string | null
          exclude_same_parent?: boolean
          id?: string
          muted_categories?: string[]
          notification_mode?: string | null
          political_alignment?: string | null
          region?: string | null
          updated_at?: string
          user_id?: string
          value_environment?: number | null
          value_labor?: number | null
          value_political_alignment?: number
          value_political_intensity?: number
          value_politics?: number | null
          value_social?: number | null
          value_weights?: Json | null
          zip_code?: string | null
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          age_range: string | null
          cares_environment: number
          cares_labor: number
          cares_politics: number
          cares_social: number
          created_at: string | null
          dealbreakers: Json | null
          id: string
          location: string | null
          pref_environment: boolean | null
          pref_labor: boolean | null
          pref_politics: boolean | null
          pref_social: boolean | null
          preference_mode: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          age_range?: string | null
          cares_environment?: number
          cares_labor?: number
          cares_politics?: number
          cares_social?: number
          created_at?: string | null
          dealbreakers?: Json | null
          id?: string
          location?: string | null
          pref_environment?: boolean | null
          pref_labor?: boolean | null
          pref_politics?: boolean | null
          pref_social?: boolean | null
          preference_mode?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          age_range?: string | null
          cares_environment?: number
          cares_labor?: number
          cares_politics?: number
          cares_social?: number
          created_at?: string | null
          dealbreakers?: Json | null
          id?: string
          location?: string | null
          pref_environment?: boolean | null
          pref_labor?: boolean | null
          pref_politics?: boolean | null
          pref_social?: boolean | null
          preference_mode?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_push_subs: {
        Row: {
          auth_enc: string | null
          auth_enc_b64: string
          created_at: string | null
          endpoint: string
          id: string
          key_alias: string | null
          p256dh_enc: string | null
          p256dh_enc_b64: string
          ua: string | null
          user_id: string
        }
        Insert: {
          auth_enc?: string | null
          auth_enc_b64: string
          created_at?: string | null
          endpoint: string
          id?: string
          key_alias?: string | null
          p256dh_enc?: string | null
          p256dh_enc_b64: string
          ua?: string | null
          user_id: string
        }
        Update: {
          auth_enc?: string | null
          auth_enc_b64?: string
          created_at?: string | null
          endpoint?: string
          id?: string
          key_alias?: string | null
          p256dh_enc?: string | null
          p256dh_enc_b64?: string
          ua?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_scans: {
        Row: {
          barcode: string | null
          brand_id: string | null
          completed_at: string | null
          created_at: string
          dedupe_key: string | null
          error_message: string | null
          id: string
          result_count: number | null
          scanned_at: string
          started_at: string | null
          status: string
          user_id: string
        }
        Insert: {
          barcode?: string | null
          brand_id?: string | null
          completed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          error_message?: string | null
          id?: string
          result_count?: number | null
          scanned_at?: string
          started_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          barcode?: string | null
          brand_id?: string | null
          completed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          error_message?: string | null
          id?: string
          result_count?: number | null
          scanned_at?: string
          started_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_scans_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      user_submissions: {
        Row: {
          brand_id: string
          created_at: string | null
          event_id: string | null
          id: string
          kind: string
          note: string | null
          url: string | null
          user_id: string
        }
        Insert: {
          brand_id: string
          created_at?: string | null
          event_id?: string | null
          id?: string
          kind: string
          note?: string | null
          url?: string | null
          user_id: string
        }
        Update: {
          brand_id?: string
          created_at?: string | null
          event_id?: string | null
          id?: string
          kind?: string
          note?: string | null
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "user_submissions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "user_submissions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      verification_audit: {
        Row: {
          created_at: string | null
          event_id: string | null
          from_status: string | null
          id: string
          reason: string | null
          to_status: string | null
        }
        Insert: {
          created_at?: string | null
          event_id?: string | null
          from_status?: string | null
          id?: string
          reason?: string | null
          to_status?: string | null
        }
        Update: {
          created_at?: string | null
          event_id?: string | null
          from_status?: string | null
          id?: string
          reason?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "verification_audit_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
    }
    Views: {
      brand_alias_suggestions: {
        Row: {
          brand_label: string | null
          product_count: number | null
          similarity_score: number | null
          suggested_brand_id: string | null
          suggested_brand_name: string | null
        }
        Relationships: []
      }
      brand_category_outlook: {
        Row: {
          brand_id: string | null
          category: string | null
          mean_score: number | null
          n: number | null
          s1: number | null
          s2: number | null
          s3: number | null
          s4: number | null
          s5: number | null
          sd: number | null
          total_weight: number | null
        }
        Relationships: [
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "community_ratings_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_data_coverage: {
        Row: {
          brand_id: string | null
          events_30d: number | null
          events_365d: number | null
          events_7d: number | null
          independent_sources: number | null
          last_event_at: string | null
          name: string | null
          parent_company: string | null
          verified_rate: number | null
        }
        Relationships: []
      }
      brand_events_with_inheritance: {
        Row: {
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          category_code: string | null
          category_impacts: Json | null
          created_at: string | null
          credibility: number | null
          description: string | null
          event_date: string | null
          event_id: string | null
          impact_environment: number | null
          impact_labor: number | null
          impact_politics: number | null
          impact_social: number | null
          inherited_from_parent: boolean | null
          is_test: boolean | null
          occurred_at: string | null
          orientation: Database["public"]["Enums"]["event_orientation"] | null
          parent_brand_id: string | null
          parent_brand_name: string | null
          relevance_score_norm: number | null
          relevance_score_raw: number | null
          resolved: boolean | null
          scope_multiplier: number | null
          score_eligible: boolean | null
          severity: string | null
          source_tier: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
          verification: Database["public"]["Enums"]["verification_level"] | null
          verified: boolean | null
        }
        Relationships: []
      }
      brand_evidence_independent: {
        Row: {
          archive_url: string | null
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          domain_kind: string | null
          domain_owner: string | null
          event_id: string | null
          id: string | null
          occurred_at: string | null
          registrable_domain: string | null
          snippet: string | null
          source_date: string | null
          source_name: string | null
          source_url: string | null
          title: string | null
          verification: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      brand_evidence_view: {
        Row: {
          archive_url: string | null
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          domain_kind: string | null
          domain_owner: string | null
          event_id: string | null
          id: string | null
          occurred_at: string | null
          registrable_domain: string | null
          snippet: string | null
          source_date: string | null
          source_name: string | null
          source_url: string | null
          title: string | null
          verification: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      brand_evidence_view_base: {
        Row: {
          archive_url: string | null
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          event_id: string | null
          evidence_id: string | null
          snippet: string | null
          source_date: string | null
          source_name: string | null
          source_url: string | null
          verification: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_latest_evidence: {
        Row: {
          brand_id: string | null
          event_id: string | null
          source_name: string | null
          title: string | null
          url: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_events"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_evidence_view_base"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "brand_latest_verified_event"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_feed_grouped"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "company_profile_feed"
            referencedColumns: ["event_id"]
          },
          {
            foreignKeyName: "event_sources_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "v_brand_sources_inline"
            referencedColumns: ["event_id"]
          },
        ]
      }
      brand_latest_verified_event: {
        Row: {
          ai_summary_md: string | null
          brand_id: string | null
          event_date: string | null
          event_id: string | null
          verification: Database["public"]["Enums"]["verification_level"] | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_monitoring_status: {
        Row: {
          brand_id: string | null
          categories_covered: string[] | null
          completeness_percent: number | null
          confidence_level: string | null
          domains_90d: number | null
          event_count: number | null
          events_30d: number | null
          events_365d: number | null
          events_7d: number | null
          has_significant_events: boolean | null
          independent_sources: number | null
          ingest_status: string | null
          last_ingest_at: string | null
          name: string | null
          verified_rate: number | null
        }
        Relationships: []
      }
      brand_profile_coverage: {
        Row: {
          brand_id: string | null
          has_all_scores: boolean | null
          has_description: boolean | null
          has_key_people: boolean | null
          has_parent_company: boolean | null
          has_shareholders: boolean | null
          name: string | null
        }
        Insert: {
          brand_id?: string | null
          has_all_scores?: never
          has_description?: never
          has_key_people?: never
          has_parent_company?: never
          has_shareholders?: never
          name?: string | null
        }
        Update: {
          brand_id?: string | null
          has_all_scores?: never
          has_description?: never
          has_key_people?: never
          has_parent_company?: never
          has_shareholders?: never
          name?: string | null
        }
        Relationships: []
      }
      brand_score_effective: {
        Row: {
          brand_id: string | null
          events_90d: number | null
          independent_sources: number | null
          last_updated: string | null
          score: number | null
          score_environment: number | null
          score_labor: number | null
          score_politics: number | null
          score_social: number | null
          verified_rate: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_score_movers_24h: {
        Row: {
          brand_id: string | null
          brand_name: string | null
          delta_24h: number | null
          last_updated: string | null
          logo_url: string | null
          score_24h_ago: number | null
          score_now: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_standings: {
        Row: {
          events_30d: number | null
          id: string | null
          last_updated: string | null
          logo_url: string | null
          name: string | null
          parent_company: string | null
          score: number | null
          score_environment: number | null
          score_labor: number | null
          score_politics: number | null
          score_social: number | null
        }
        Relationships: []
      }
      brand_trending: {
        Row: {
          avg_score: number | null
          brand_id: string | null
          event_count_24h: number | null
          events_30d: number | null
          events_7d: number | null
          independent_sources: number | null
          last_event_at: string | null
          logo_url: string | null
          name: string | null
          score: number | null
          trend_score: number | null
          verified_rate: number | null
        }
        Relationships: []
      }
      company_feed_grouped: {
        Row: {
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          category_code: string | null
          created_at: string | null
          description: string | null
          event_date: string | null
          event_id: string | null
          group_name: string | null
          group_order: number | null
          occurred_at: string | null
          orientation: Database["public"]["Enums"]["event_orientation"] | null
          relevance_score_raw: number | null
          severity: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
          verification: Database["public"]["Enums"]["verification_level"] | null
          verification_rank: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      company_profile_feed: {
        Row: {
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          category_code: string | null
          created_at: string | null
          description: string | null
          event_date: string | null
          event_id: string | null
          occurred_at: string | null
          orientation: Database["public"]["Enums"]["event_orientation"] | null
          relevance_score_raw: number | null
          severity: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
          verification: Database["public"]["Enums"]["verification_level"] | null
        }
        Insert: {
          brand_id?: string | null
          category?: Database["public"]["Enums"]["event_category"] | null
          category_code?: string | null
          created_at?: string | null
          description?: string | null
          event_date?: string | null
          event_id?: string | null
          occurred_at?: string | null
          orientation?: Database["public"]["Enums"]["event_orientation"] | null
          relevance_score_raw?: number | null
          severity?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
          verification?:
            | Database["public"]["Enums"]["verification_level"]
            | null
        }
        Update: {
          brand_id?: string | null
          category?: Database["public"]["Enums"]["event_category"] | null
          category_code?: string | null
          created_at?: string | null
          description?: string | null
          event_date?: string | null
          event_id?: string | null
          occurred_at?: string | null
          orientation?: Database["public"]["Enums"]["event_orientation"] | null
          relevance_score_raw?: number | null
          severity?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
          verification?:
            | Database["public"]["Enums"]["verification_level"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      digest_events_last_24h: {
        Row: {
          brand_id: string | null
          brand_name: string | null
          categories: string[] | null
          first_event: string | null
          last_event: string | null
          new_events: number | null
        }
        Relationships: []
      }
      enrichment_queue_summary: {
        Row: {
          avg_age_min: number | null
          avg_attempts: number | null
          jobs: number | null
          next_scheduled_run: string | null
          status: string | null
        }
        Relationships: []
      }
      ingestion_metrics_daily: {
        Row: {
          avg_merge_rate: number | null
          day: string | null
          runs: number | null
          total_failed: number | null
          total_merged: number | null
          total_queued: number | null
          total_staged: number | null
        }
        Relationships: []
      }
      ops_health_24h: {
        Row: {
          bad_verification: number | null
          below_gate: number | null
          category_breakdown: Json | null
          null_category: number | null
          total_24h: number | null
          verification_breakdown: Json | null
        }
        Relationships: []
      }
      product_alternatives: {
        Row: {
          avg_score: number | null
          brand_id: string | null
          brand_name: string | null
          category: string | null
          logo_url: string | null
          product_count: number | null
        }
        Relationships: []
      }
      product_brand_profile: {
        Row: {
          barcode: string | null
          brand_id: string | null
          brand_name: string | null
          category: string | null
          description: string | null
          last_updated: string | null
          logo_url: string | null
          parent_company: string | null
          product_id: string | null
          product_name: string | null
          score: number | null
          score_environment: number | null
          score_labor: number | null
          score_politics: number | null
          score_social: number | null
          website: string | null
        }
        Relationships: []
      }
      product_claims_moderator: {
        Row: {
          barcode_ean13: string | null
          claimed_brand_id: string | null
          confidence: number | null
          created_at: string | null
          created_by: string | null
          downvotes: number | null
          id: string | null
          moderated_at: string | null
          moderated_by: string | null
          product_name: string | null
          rejection_reason: string | null
          score: number | null
          source_hint: string | null
          status: Database["public"]["Enums"]["submission_status"] | null
          upvotes: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      product_claims_moderator_base: {
        Row: {
          barcode_ean13: string | null
          claimed_brand_id: string | null
          confidence: number | null
          created_at: string | null
          created_by: string | null
          downvotes: number | null
          id: string | null
          moderated_at: string | null
          moderated_by: string | null
          product_name: string | null
          rejection_reason: string | null
          score: number | null
          source_hint: string | null
          status: Database["public"]["Enums"]["submission_status"] | null
          upvotes: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "product_claims_claimed_brand_id_fkey"
            columns: ["claimed_brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      top_unknown_products: {
        Row: {
          barcode: string | null
          first_seen: string | null
          hours_since_last_seen: number | null
          last_seen: string | null
          seen_count: number | null
        }
        Relationships: []
      }
      v_baseline_inputs_24m: {
        Row: {
          brand_id: string | null
          brand_name: string | null
          calculated_at: string | null
          distinct_sources_24m: number | null
          env_actions_24m: number | null
          env_certifications: number | null
          env_emissions_percentile: number | null
          env_superfund_active: number | null
          events_last_12m: number | null
          labor_fatalities_24m: number | null
          labor_fines_24m: number | null
          labor_sentiment_24m: number | null
          labor_violations_24m: number | null
          pol_dem_donations_24m: number | null
          pol_donations_24m: number | null
          pol_lobbying_24m: number | null
          pol_rep_donations_24m: number | null
          social_lawsuits_24m: number | null
          social_recalls_class1_24m: number | null
          social_recalls_class2_24m: number | null
          social_recalls_class3_24m: number | null
          social_sentiment_avg: number | null
          total_events_24m: number | null
        }
        Relationships: []
      }
      v_baseline_inputs_90d: {
        Row: {
          brand_id: string | null
          brand_name: string | null
          calculated_at: string | null
          env_actions_90d: number | null
          env_mixed_90d: number | null
          labor_fatalities_90d: number | null
          labor_fines_90d: number | null
          labor_mixed_90d: number | null
          labor_sentiment_90d: number | null
          labor_violations_90d: number | null
          pol_dem_donations_90d: number | null
          pol_donations_90d: number | null
          pol_mixed_90d: number | null
          pol_rep_donations_90d: number | null
          social_lawsuits_90d: number | null
          social_mixed_90d: number | null
          social_recalls_class1_90d: number | null
          social_recalls_class2_90d: number | null
          social_recalls_class3_90d: number | null
          total_events_90d: number | null
        }
        Relationships: []
      }
      v_brand_completeness: {
        Row: {
          created_at: string | null
          description: string | null
          distinct_domains: number | null
          enrichment_stage: string | null
          evidence_count: number | null
          has_description: boolean | null
          has_logo: boolean | null
          has_pillars: boolean | null
          has_website: boolean | null
          has_wikidata: boolean | null
          id: string | null
          logo_url: string | null
          name: string | null
          parent_company: string | null
          slug: string | null
          status: string | null
          tier: number | null
          website: string | null
          wikidata_qid: string | null
        }
        Relationships: []
      }
      v_brand_confidence_pivot: {
        Row: {
          brand_id: string | null
          dimensions_with_evidence: number | null
          environment_confidence: string | null
          labor_confidence: string | null
          politics_confidence: string | null
          social_confidence: string | null
        }
        Relationships: []
      }
      v_brand_dimension_evidence: {
        Row: {
          brand_id: string | null
          confidence_level: string | null
          dimension: string | null
          distinct_domains: number | null
          evidence_count: number | null
          latest_evidence: string | null
          verified_count: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      v_brand_duplicate_clusters: {
        Row: {
          brands: Json | null
          cluster_size: number | null
          normalized_name: string | null
        }
        Relationships: []
      }
      v_brand_parent: {
        Row: {
          brand_id: string | null
          company_id: string | null
          confidence: number | null
          relationship: string | null
          source: string | null
        }
        Insert: {
          brand_id?: string | null
          company_id?: string | null
          confidence?: number | null
          relationship?: string | null
          source?: string | null
        }
        Update: {
          brand_id?: string | null
          company_id?: string | null
          confidence?: number | null
          relationship?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "company_ownership_child_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_parent_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_ownership_parent_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_co_parent_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_co_parent_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "v_company_identity_completeness"
            referencedColumns: ["id"]
          },
        ]
      }
      v_brand_quick_take: {
        Row: {
          brand_id: string | null
          composite_score: number | null
          environment_score: number | null
          labor_score: number | null
          last_updated: string | null
          politics_score: number | null
          social_score: number | null
        }
        Insert: {
          brand_id?: string | null
          composite_score?: never
          environment_score?: number | null
          labor_score?: number | null
          last_updated?: string | null
          politics_score?: number | null
          social_score?: number | null
        }
        Update: {
          brand_id?: string | null
          composite_score?: never
          environment_score?: number | null
          labor_score?: number | null
          last_updated?: string | null
          politics_score?: number | null
          social_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_scores_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: true
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      v_brand_sources_inline: {
        Row: {
          amount: number | null
          brand_id: string | null
          category: Database["public"]["Enums"]["event_category"] | null
          event_id: string | null
          occurred_at: string | null
          severity: string | null
          source: string | null
          title: string | null
          url: string | null
          verification: Database["public"]["Enums"]["verification_level"] | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_alias_suggestions"
            referencedColumns: ["suggested_brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_data_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_monitoring_status"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_profile_coverage"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_standings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brand_trending"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "digest_events_last_24h"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_alternatives"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "product_brand_profile"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_24m"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_baseline_inputs_90d"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_completeness"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brand_confidence_pivot"
            referencedColumns: ["brand_id"]
          },
          {
            foreignKeyName: "brand_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "v_brands_needing_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      v_brands_needing_logos: {
        Row: {
          id: string | null
          name: string | null
          website: string | null
          wikidata_qid: string | null
        }
        Insert: {
          id?: string | null
          name?: string | null
          website?: string | null
          wikidata_qid?: string | null
        }
        Update: {
          id?: string | null
          name?: string | null
          website?: string | null
          wikidata_qid?: string | null
        }
        Relationships: []
      }
      v_category_groups: {
        Row: {
          group_name: string | null
          group_order: number | null
        }
        Relationships: []
      }
      v_category_map: {
        Row: {
          code: string | null
          group_name: string | null
        }
        Relationships: []
      }
      v_coalescing_effectiveness: {
        Row: {
          coalesced: number | null
          coalesced_pct: number | null
          hour: string | null
          non_coalesced: number | null
        }
        Relationships: []
      }
      v_company_identity_completeness: {
        Row: {
          id: string | null
          identifier_count: number | null
          identifier_coverage_pct: number | null
          identifiers_updated_at: string | null
          identity_sources: string[] | null
          lei: string | null
          name: string | null
          opencorporates_id: string | null
          sec_cik: string | null
          ticker: string | null
          website_domain: string | null
          wikidata_qid: string | null
        }
        Insert: {
          id?: string | null
          identifier_count?: never
          identifier_coverage_pct?: never
          identifiers_updated_at?: string | null
          identity_sources?: string[] | null
          lei?: string | null
          name?: string | null
          opencorporates_id?: string | null
          sec_cik?: string | null
          ticker?: string | null
          website_domain?: string | null
          wikidata_qid?: string | null
        }
        Update: {
          id?: string | null
          identifier_count?: never
          identifier_coverage_pct?: never
          identifiers_updated_at?: string | null
          identity_sources?: string[] | null
          lei?: string | null
          name?: string | null
          opencorporates_id?: string | null
          sec_cik?: string | null
          ticker?: string | null
          website_domain?: string | null
          wikidata_qid?: string | null
        }
        Relationships: []
      }
      v_notification_metrics_hourly: {
        Row: {
          avg_delta: number | null
          brands_notified: number | null
          hour: string | null
          sent_fail: number | null
          sent_ok: number | null
          users_notified: number | null
        }
        Relationships: []
      }
      v_notification_usage_today: {
        Row: {
          brand_id: string | null
          sent_today: number | null
          user_id: string | null
        }
        Relationships: []
      }
      v_ownership_conflicts: {
        Row: {
          brand_name: string | null
          child_brand_id: string | null
          confidence: number | null
          conflict_type: string | null
          detail: string | null
        }
        Relationships: []
      }
      v_ownership_trail: {
        Row: {
          confidence: number | null
          entity_id: string | null
          entity_name: string | null
          entity_type: string | null
          level: number | null
          logo_url: string | null
          parent_id: string | null
          path_ids: string[] | null
          relationship: string | null
          source: string | null
        }
        Relationships: []
      }
      v_parent_rollups: {
        Row: {
          child_brands: string[] | null
          child_count: number | null
          parent_conf_env: number | null
          parent_conf_labor: number | null
          parent_conf_pol: number | null
          parent_conf_soc: number | null
          parent_environment: number | null
          parent_id: string | null
          parent_labor: number | null
          parent_politics: number | null
          parent_social: number | null
        }
        Relationships: []
      }
      v_rate_limit_pressure: {
        Row: {
          call_count: number | null
          limit_per_window: number | null
          source: string | null
          usage_percent: number | null
          window_kind: string | null
        }
        Relationships: []
      }
      v_user_preferences_safe: {
        Row: {
          created_at: string | null
          digest_time: string | null
          exclude_same_parent: boolean | null
          muted_categories: string[] | null
          notification_mode: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          digest_time?: string | null
          exclude_same_parent?: boolean | null
          muted_categories?: string[] | null
          notification_mode?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          digest_time?: string | null
          exclude_same_parent?: boolean | null
          muted_categories?: string[] | null
          notification_mode?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      admin_add_evidence:
        | {
            Args: {
              p_brand_id: string
              p_category: string
              p_event_date: string
              p_notes?: string
              p_source_url: string
              p_title: string
              p_verification: string
            }
            Returns: {
              event_id: string
              source_id: string
            }[]
          }
        | {
            Args: {
              p_brand_id: string
              p_category?: string
              p_notes?: string
              p_occurred_at?: string
              p_title: string
              p_url: string
              p_verification?: string
            }
            Returns: Json
          }
      admin_refresh_coverage: { Args: never; Returns: undefined }
      admin_verify_brand_identity: {
        Args: { p_brand_id: string }
        Returns: Json
      }
      allow_push_send: {
        Args: { p_brand: string; p_category: string; p_user_id: string }
        Returns: boolean
      }
      app_brand_alias_candidates: {
        Args: { p_summary: string; p_title: string }
        Returns: {
          brand_id: string
          confidence: number
          method: string
        }[]
      }
      app_brand_trigram_candidates: {
        Args: { p_title: string }
        Returns: {
          brand_id: string
          confidence: number
          method: string
        }[]
      }
      assign_credibility_tier: { Args: { domain: string }; Returns: string }
      brand_events_last_24h: {
        Args: { brand_id_param: string }
        Returns: number
      }
      brand_profile_view: { Args: { p_brand_id: string }; Returns: Json }
      can_user_scan: { Args: { p_user_id: string }; Returns: Json }
      canonicalize_source_url: {
        Args: { p_url: string }
        Returns: {
          canonical_url: string
          domain_owner: string
          source_name: string
        }[]
      }
      check_push_encryption_status: {
        Args: never
        Returns: {
          encrypted_count: number
          encryption_complete: boolean
          plaintext_count: number
          total_subs: number
        }[]
      }
      cleanup_old_notification_logs: { Args: never; Returns: number }
      compute_brand_normalized_key: {
        Args: { input_name: string }
        Returns: string
      }
      compute_brand_score: {
        Args: { p_brand: string }
        Returns: {
          brand_id: string
          score: number
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
        }[]
      }
      compute_score_eligibility: {
        Args: {
          p_category: string
          p_category_confidence: number
          p_category_impacts: Json
          p_is_irrelevant: boolean
          p_source_tier: string
        }
        Returns: boolean
      }
      current_window_start: { Args: { p_kind: string }; Returns: string }
      ensure_default_scores: { Args: { _brand_id: string }; Returns: undefined }
      generate_brand_slug: {
        Args: { brand_id: string; brand_name: string }
        Returns: string
      }
      generate_clean_slug: { Args: { input_name: string }; Returns: string }
      generate_slug: {
        Args: { brand_name: string; brand_uuid: string }
        Returns: string
      }
      get_activation_blockers: {
        Args: never
        Returns: {
          avg_events: number
          avg_proximity: number
          brand_count: number
          missing_description: number
          missing_events: number
          missing_logo: number
          missing_parent: number
          tier: string
        }[]
      }
      get_activation_queue: {
        Args: { batch_size?: number }
        Returns: {
          alias_count: number
          brand_id: string
          brand_name: string
          event_count: number
          has_description: boolean
          has_logo: boolean
          has_parent: boolean
          proximity_score: number
          tier: string
        }[]
      }
      get_better_alternatives: {
        Args: { p_limit?: number; p_raw_gtin: string }
        Returns: {
          avg_score: number
          brand_id: string
          brand_name: string
          logo_url: string
          product_count: number
        }[]
      }
      get_brand_alternatives: {
        Args: { p_brand_id: string; p_type?: string }
        Returns: {
          alternative_brand_id: string
          attributes: string[]
          brand_name: string
          logo_url: string
          parent_company: string
          reason: string
          score: number
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
        }[]
      }
      get_brand_company_info: { Args: { p_brand_id: string }; Returns: Json }
      get_brand_completeness_metrics: { Args: never; Returns: Json }
      get_brand_data_confidence: {
        Args: { p_brand_id: string }
        Returns: {
          categories_covered: number
          completeness_percent: number
          confidence_level: Database["public"]["Enums"]["data_confidence"]
          has_significant_events: boolean
        }[]
      }
      get_brand_feed_with_subsidiaries: {
        Args: {
          p_brand_id: string
          p_include_subsidiaries?: boolean
          p_limit?: number
        }
        Returns: {
          brand_id: string
          brand_name: string
          category: Database["public"]["Enums"]["event_category"]
          category_code: string
          description: string
          event_date: string
          event_id: string
          is_parent_entity: boolean
          orientation: string
          severity: string
          source_url: string
          title: string
          verification: Database["public"]["Enums"]["verification_level"]
        }[]
      }
      get_brand_investors: {
        Args: { p_brand_id: string }
        Returns: {
          confidence: number
          effective_from: string
          effective_to: string
          investor_company_id: string
          investor_name: string
          is_current: boolean
          relationship_role: string
          source: string
          source_url: string
        }[]
      }
      get_brand_ownership: { Args: { p_brand_id: string }; Returns: Json }
      get_brand_profile_state: { Args: { p_brand_id: string }; Returns: Json }
      get_brand_profile_tier: { Args: { p_brand_id: string }; Returns: Json }
      get_brand_rollup_scores: { Args: { p_brand_id: string }; Returns: Json }
      get_brands_missing_key_people: {
        Args: never
        Returns: {
          id: string
          name: string
          parent_company_id: string
          wikidata_qid: string
        }[]
      }
      get_brands_needing_scores: {
        Args: never
        Returns: {
          event_count: number
          id: string
          name: string
        }[]
      }
      get_brands_with_event_counts: {
        Args: never
        Returns: {
          event_count: number
          id: string
          last_ingestion: string
          name: string
          wikidata_qid: string
        }[]
      }
      get_clustered_brand_events: {
        Args: { p_brand_id: string; p_limit?: number }
        Returns: {
          ai_summary: string
          category: string
          cluster_size: number
          event_id: string
          occurred_at: string
          severity: string
          source_url: string
          title: string
          verification: string
        }[]
      }
      get_corroboration_clusters: {
        Args: {
          min_credibility?: number
          min_domains?: number
          window_days?: number
        }
        Returns: {
          avg_cred: number
          brand_id: string
          category: Database["public"]["Enums"]["event_category"]
          day: string
          domain_count: number
          domains: string[]
          event_ids: string[]
          title_fp: string
        }[]
      }
      get_coverage_metrics: { Args: never; Returns: Json }
      get_enrichment_coverage: { Args: never; Returns: Json }
      get_enrichment_stats: { Args: never; Returns: Json }
      get_fair_feed: {
        Args: { p_limit?: number; p_max_per_brand?: number }
        Returns: {
          brand_id: string
          brand_logo_url: string
          brand_name: string
          category: string
          created_at: string
          event_date: string
          event_id: string
          materiality_score: number
          parent_company: string
          source_url: string
          title: string
        }[]
      }
      get_health_dashboard: { Args: never; Returns: Json }
      get_incomplete_brands: {
        Args: never
        Returns: {
          id: string
          name: string
          wikidata_qid: string
        }[]
      }
      get_ingestion_health: { Args: never; Returns: Json }
      get_key_people_for_brand: { Args: { p_brand_id: string }; Returns: Json }
      get_next_brands_fair_rotation: {
        Args: { p_limit?: number }
        Returns: {
          brand_id: string
          brand_name: string
          company_size: string
        }[]
      }
      get_operating_parent: {
        Args: { p_brand_id: string }
        Returns: {
          confidence: number
          parent_company_id: string
          parent_name: string
          relationship_role: string
          source: string
          source_url: string
        }[]
      }
      get_ownership_graph: { Args: { p_brand_id: string }; Returns: Json }
      get_power_profit: { Args: { p_brand_id: string }; Returns: Json }
      get_product_by_barcode: {
        Args: { p_raw_gtin: string }
        Returns: {
          brand_id: string
          brand_name: string
          brand_sku: string
          category: string
          description: string
          gtin: string
          last_updated: string
          logo_url: string
          parent_company: string
          product_id: string
          product_name: string
          score: number
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
          website: string
        }[]
      }
      get_product_coverage_metrics: { Args: never; Returns: Json }
      get_scans_used_month: { Args: { p_user: string }; Returns: number }
      get_shareholder_breakdown: {
        Args: { p_brand_id: string; p_max_items?: number }
        Returns: Json
      }
      get_smart_alternatives: {
        Args: { p_brand_id: string; p_limit?: number }
        Returns: {
          alt_group: string
          brand_id: string
          brand_name: string
          company_type: string
          logo_url: string
          parent_company: string
          reason: string
          score: number
          score_environment: number
          score_labor: number
          score_politics: number
          score_social: number
        }[]
      }
      get_source_credibility: {
        Args: { source_name_param: string }
        Returns: number
      }
      get_top_shareholders: {
        Args: { p_brand_id: string; p_limit?: number }
        Returns: {
          confidence: number
          investor_company_id: string
          investor_name: string
          is_asset_manager: boolean
          last_verified_at: string
          pct: number
          source: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_brand_api_usage: {
        Args: { p_brand_id: string; p_calls?: number }
        Returns: undefined
      }
      increment_rate_limit: {
        Args: { p_source: string; p_window_start: string }
        Returns: undefined
      }
      is_admin: { Args: never; Returns: boolean }
      is_mod_or_admin: { Args: { uid: string }; Returns: boolean }
      log_notification: {
        Args: {
          p_brand_id: string
          p_category: string
          p_delta?: number
          p_error?: string
          p_success?: boolean
          p_user_id: string
        }
        Returns: undefined
      }
      log_sensitive_access: {
        Args: {
          p_action: string
          p_details?: Json
          p_record_id?: string
          p_table_name: string
        }
        Returns: undefined
      }
      log_unknown_barcode: {
        Args: { p_barcode: string; p_user_agent?: string }
        Returns: undefined
      }
      merge_brands: {
        Args: { p_canonical_id: string; p_duplicate_id: string }
        Returns: Json
      }
      merge_staged_products_batch: {
        Args: { batch_size?: number; dry_run?: boolean }
        Returns: {
          created_brands: number
          merged: number
          remaining: number
          sample_unmapped: string[]
          skipped_unmapped: number
        }[]
      }
      normalize_barcode: { Args: { raw: string }; Returns: string }
      normalize_brand_label: { Args: { txt: string }; Returns: string }
      personalized_brand_score: {
        Args: { p_brand_id: string; p_user_id: string }
        Returns: number
      }
      personalized_brand_score_v2: {
        Args: { p_brand_id: string; p_user_id?: string }
        Returns: Json
      }
      personalized_brand_score_v3: {
        Args: { p_brand_id: string; p_user_id?: string }
        Returns: Json
      }
      promote_eligible_brands: {
        Args: never
        Returns: {
          brand_id: string
          brand_name: string
        }[]
      }
      reclassify_all_events: {
        Args: never
        Returns: {
          financial_count: number
          legal_count: number
          recall_count: number
          regulatory_count: number
          updated_count: number
        }[]
      }
      recompute_brand_coverage_status: { Args: never; Returns: undefined }
      record_coverage_snapshot: { Args: never; Returns: undefined }
      refresh_brand_coverage: { Args: never; Returns: undefined }
      refresh_community_outlook: { Args: never; Returns: undefined }
      refresh_coverage_materialized_view: { Args: never; Returns: undefined }
      request_brand_coverage: {
        Args: {
          p_barcode?: string
          p_brand_id?: string
          p_brand_name?: string
          p_reason?: string
        }
        Returns: string
      }
      reservoir_daily_decay: { Args: never; Returns: undefined }
      reset_stale_building_brands: { Args: never; Returns: number }
      resolve_company_by_identifier: {
        Args: {
          p_domain?: string
          p_legal_name?: string
          p_lei?: string
          p_opencorporates_id?: string
          p_sec_cik?: string
          p_ticker?: string
          p_wikidata_qid?: string
        }
        Returns: string
      }
      resolve_company_for_brand: {
        Args: { p_brand_id: string }
        Returns: string
      }
      rpc_get_brand_ownership_header: {
        Args: { p_brand_id: string }
        Returns: {
          is_ultimate_parent: boolean
          owner_company_name: string
          ultimate_parent_name: string
        }[]
      }
      rpc_get_brand_quick_take: {
        Args: { p_brand_id: string }
        Returns: {
          composite_score: number
          environment_score: number
          labor_score: number
          last_updated: string
          politics_score: number
          social_score: number
        }[]
      }
      rpc_get_brand_subsidiaries: {
        Args: { p_brand_id: string }
        Returns: {
          brand_id: string
          brand_name: string
          confidence: number
          logo_url: string
          relationship: string
        }[]
      }
      rpc_get_key_people: {
        Args: { p_brand_id: string }
        Returns: {
          end_date: string
          image_url: string
          last_updated: string
          person_name: string
          person_qid: string
          role: string
          seniority: string
          source: string
          start_date: string
          title: string
        }[]
      }
      rpc_get_top_shareholders: {
        Args: { p_brand_id: string; p_limit?: number }
        Returns: {
          as_of: string
          data_source: string
          holder_name: string
          holder_type: string
          holder_url: string
          holder_wikidata_qid: string
          is_asset_manager: boolean
          last_updated: string
          percent_owned: number
          shares_owned: number
          source: string
          wikipedia_url: string
        }[]
      }
      scan_product_lookup: {
        Args: { p_upc: string }
        Returns: {
          brand_id: string
          brand_name: string
          category: string
          events_90d: number
          independent_sources: number
          product_id: string
          product_name: string
          score: number
          score_updated: string
          size: string
          upc: string
          verified_rate: number
        }[]
      }
      search_brands_fuzzy: {
        Args: { min_similarity?: number; search_term: string }
        Returns: {
          id: string
          name: string
          parent_company: string
          similarity: number
        }[]
      }
      search_catalog: { Args: { p_limit?: number; p_q: string }; Returns: Json }
      test_article_categorization: {
        Args: {
          p_body: string
          p_domain: string
          p_path: string
          p_title: string
        }
        Returns: {
          category_code: string
          match_type: string
          matched_rule_id: string
          pattern: string
          priority: number
          rule_notes: string
        }[]
      }
      try_spend: {
        Args: { p_cost?: number; p_source: string }
        Returns: boolean
      }
      unaccent: { Args: { "": string }; Returns: string }
      unaccent_lower_immutable: { Args: { t: string }; Returns: string }
      unlock_stale_jobs: { Args: { timeout_seconds: number }; Returns: number }
      upc_check_digit: { Args: { barcode: string }; Returns: string }
      upsert_coalesced_job: {
        Args: {
          p_key: string
          p_not_before: string
          p_payload: Json
          p_stage: string
        }
        Returns: undefined
      }
      upsert_company_spine:
        | {
            Args: {
              p_country?: string
              p_description?: string
              p_domain?: string
              p_exchange?: string
              p_founded_year?: number
              p_is_public?: boolean
              p_jurisdiction?: string
              p_legal_name?: string
              p_lei?: string
              p_logo_url?: string
              p_name: string
              p_opencorporates_id?: string
              p_sec_cik?: string
              p_source?: string
              p_ticker?: string
              p_wikidata_qid?: string
            }
            Returns: string
          }
        | {
            Args: {
              p_exchange?: string
              p_jurisdiction?: string
              p_legal_name?: string
              p_lei?: string
              p_name: string
              p_opencorporates_id?: string
              p_sec_cik?: string
              p_ticker?: string
              p_website_domain?: string
              p_wikidata_qid?: string
            }
            Returns: string
          }
      verification_rank: { Args: { v: string }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "user" | "moderator"
      company_type:
        | "conglomerate"
        | "public"
        | "private"
        | "independent"
        | "local"
        | "cooperative"
        | "nonprofit"
      company_type_enum:
        | "public"
        | "private"
        | "subsidiary"
        | "independent"
        | "unknown"
      data_confidence: "none" | "low" | "medium" | "high"
      entity_type:
        | "company"
        | "brand"
        | "brand_family"
        | "joint_venture"
        | "retailer_private_label"
      event_category:
        | "labor"
        | "environment"
        | "politics"
        | "social"
        | "cultural-values"
        | "general"
      event_orientation: "positive" | "negative" | "mixed"
      evidence_status: "pending" | "resolved" | "no_evidence" | "failed"
      link_kind: "article" | "database" | "homepage"
      ownership_relation:
        | "brand_of"
        | "division_of"
        | "subsidiary_of"
        | "acquired_by"
        | "licensed_to"
        | "distributed_by"
        | "joint_venture_with"
        | "private_label_for"
      ownership_role:
        | "ultimate_operating_parent"
        | "legal_parent"
        | "brand_owner"
        | "subsidiary_of"
        | "major_shareholder"
        | "private_equity_sponsor"
        | "historical_parent"
        | "investor"
        | "licensed_to"
        | "distributed_by"
        | "joint_venture_with"
        | "private_label_for"
      people_role: "chief_executive_officer" | "founder" | "chairperson"
      submission_status: "pending" | "verified" | "rejected"
      verification_level: "unverified" | "corroborated" | "official"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "moderator"],
      company_type: [
        "conglomerate",
        "public",
        "private",
        "independent",
        "local",
        "cooperative",
        "nonprofit",
      ],
      company_type_enum: [
        "public",
        "private",
        "subsidiary",
        "independent",
        "unknown",
      ],
      data_confidence: ["none", "low", "medium", "high"],
      entity_type: [
        "company",
        "brand",
        "brand_family",
        "joint_venture",
        "retailer_private_label",
      ],
      event_category: [
        "labor",
        "environment",
        "politics",
        "social",
        "cultural-values",
        "general",
      ],
      event_orientation: ["positive", "negative", "mixed"],
      evidence_status: ["pending", "resolved", "no_evidence", "failed"],
      link_kind: ["article", "database", "homepage"],
      ownership_relation: [
        "brand_of",
        "division_of",
        "subsidiary_of",
        "acquired_by",
        "licensed_to",
        "distributed_by",
        "joint_venture_with",
        "private_label_for",
      ],
      ownership_role: [
        "ultimate_operating_parent",
        "legal_parent",
        "brand_owner",
        "subsidiary_of",
        "major_shareholder",
        "private_equity_sponsor",
        "historical_parent",
        "investor",
        "licensed_to",
        "distributed_by",
        "joint_venture_with",
        "private_label_for",
      ],
      people_role: ["chief_executive_officer", "founder", "chairperson"],
      submission_status: ["pending", "verified", "rejected"],
      verification_level: ["unverified", "corroborated", "official"],
    },
  },
} as const
