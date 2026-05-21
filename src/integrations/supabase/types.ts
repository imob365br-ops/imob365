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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          created_at: string
          entity: string | null
          entity_id: string | null
          id: string
          ip: string | null
          metadata: Json
          tenant_id: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          ip?: string | null
          metadata?: Json
          tenant_id?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          ip?: string | null
          metadata?: Json
          tenant_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      cartorio_registros: {
        Row: {
          arquivo_url: string | null
          cartorio_nome: string | null
          cidade: string | null
          contrato_id: string | null
          created_at: string
          created_by: string | null
          custas: number | null
          data_protocolo: string | null
          data_registro: string | null
          id: string
          imovel_id: string | null
          observacoes: string | null
          protocolo: string | null
          status: string
          tenant_id: string
          tipo: string
          uf: string | null
          updated_at: string
        }
        Insert: {
          arquivo_url?: string | null
          cartorio_nome?: string | null
          cidade?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          custas?: number | null
          data_protocolo?: string | null
          data_registro?: string | null
          id?: string
          imovel_id?: string | null
          observacoes?: string | null
          protocolo?: string | null
          status?: string
          tenant_id: string
          tipo: string
          uf?: string | null
          updated_at?: string
        }
        Update: {
          arquivo_url?: string | null
          cartorio_nome?: string | null
          cidade?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          custas?: number | null
          data_protocolo?: string | null
          data_registro?: string | null
          id?: string
          imovel_id?: string | null
          observacoes?: string | null
          protocolo?: string | null
          status?: string
          tenant_id?: string
          tipo?: string
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartorio_registros_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartorio_registros_imovel_id_fkey"
            columns: ["imovel_id"]
            isOneToOne: false
            referencedRelation: "imoveis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartorio_registros_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      comissoes: {
        Row: {
          contrato_id: string | null
          corretor_id: string
          created_at: string
          created_by: string | null
          data_pagamento: string | null
          data_prevista: string | null
          id: string
          lancamento_id: string | null
          observacoes: string | null
          percentual: number | null
          status: Database["public"]["Enums"]["comissao_status"]
          tenant_id: string
          updated_at: string
          valor: number
        }
        Insert: {
          contrato_id?: string | null
          corretor_id: string
          created_at?: string
          created_by?: string | null
          data_pagamento?: string | null
          data_prevista?: string | null
          id?: string
          lancamento_id?: string | null
          observacoes?: string | null
          percentual?: number | null
          status?: Database["public"]["Enums"]["comissao_status"]
          tenant_id: string
          updated_at?: string
          valor?: number
        }
        Update: {
          contrato_id?: string | null
          corretor_id?: string
          created_at?: string
          created_by?: string | null
          data_pagamento?: string | null
          data_prevista?: string | null
          id?: string
          lancamento_id?: string | null
          observacoes?: string | null
          percentual?: number | null
          status?: Database["public"]["Enums"]["comissao_status"]
          tenant_id?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_corretor_id_fkey"
            columns: ["corretor_id"]
            isOneToOne: false
            referencedRelation: "corretores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "lancamentos_financeiros"
            referencedColumns: ["id"]
          },
        ]
      }
      contrato_partes: {
        Row: {
          contrato_id: string
          created_at: string
          documento: string | null
          email: string | null
          id: string
          nome: string
          papel: Database["public"]["Enums"]["parte_papel"]
          telefone: string | null
          tenant_id: string
        }
        Insert: {
          contrato_id: string
          created_at?: string
          documento?: string | null
          email?: string | null
          id?: string
          nome: string
          papel: Database["public"]["Enums"]["parte_papel"]
          telefone?: string | null
          tenant_id: string
        }
        Update: {
          contrato_id?: string
          created_at?: string
          documento?: string | null
          email?: string | null
          id?: string
          nome?: string
          papel?: Database["public"]["Enums"]["parte_papel"]
          telefone?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contrato_partes_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      contrato_templates: {
        Row: {
          ativo: boolean
          conteudo: string
          created_at: string
          created_by: string | null
          id: string
          nome: string
          tenant_id: string
          tipo: Database["public"]["Enums"]["contrato_tipo"]
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          conteudo?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          tenant_id: string
          tipo?: Database["public"]["Enums"]["contrato_tipo"]
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          conteudo?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          tenant_id?: string
          tipo?: Database["public"]["Enums"]["contrato_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      contratos: {
        Row: {
          arquivo_path: string | null
          comissao_percentual: number | null
          comissao_valor: number | null
          corretor_id: string | null
          created_at: string
          created_by: string | null
          data_fim: string | null
          data_inicio: string | null
          id: string
          imovel_id: string | null
          lead_id: string | null
          numero: string | null
          observacoes: string | null
          status: Database["public"]["Enums"]["contrato_status"]
          tenant_id: string
          tipo: Database["public"]["Enums"]["contrato_tipo"]
          updated_at: string
          valor: number
        }
        Insert: {
          arquivo_path?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          id?: string
          imovel_id?: string | null
          lead_id?: string | null
          numero?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["contrato_status"]
          tenant_id: string
          tipo?: Database["public"]["Enums"]["contrato_tipo"]
          updated_at?: string
          valor?: number
        }
        Update: {
          arquivo_path?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          id?: string
          imovel_id?: string | null
          lead_id?: string | null
          numero?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["contrato_status"]
          tenant_id?: string
          tipo?: Database["public"]["Enums"]["contrato_tipo"]
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      corretores: {
        Row: {
          ativo: boolean
          bio: string | null
          cargo: string | null
          comissao_padrao: number | null
          created_at: string
          creci: string | null
          creci_uf: string | null
          email: string | null
          foto_url: string | null
          id: string
          nome: string
          publico: boolean
          slug: string
          telefone: string | null
          tenant_id: string
          updated_at: string
          user_id: string | null
          whatsapp: string | null
        }
        Insert: {
          ativo?: boolean
          bio?: string | null
          cargo?: string | null
          comissao_padrao?: number | null
          created_at?: string
          creci?: string | null
          creci_uf?: string | null
          email?: string | null
          foto_url?: string | null
          id?: string
          nome: string
          publico?: boolean
          slug: string
          telefone?: string | null
          tenant_id: string
          updated_at?: string
          user_id?: string | null
          whatsapp?: string | null
        }
        Update: {
          ativo?: boolean
          bio?: string | null
          cargo?: string | null
          comissao_padrao?: number | null
          created_at?: string
          creci?: string | null
          creci_uf?: string | null
          email?: string | null
          foto_url?: string | null
          id?: string
          nome?: string
          publico?: boolean
          slug?: string
          telefone?: string | null
          tenant_id?: string
          updated_at?: string
          user_id?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      global_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      imoveis: {
        Row: {
          aceita_financiamento: boolean
          aceita_permuta: boolean
          area_total: number | null
          area_util: number | null
          banheiros: number | null
          caracteristicas: string[]
          codigo_interno: string | null
          condominio: number | null
          corretor_responsavel_id: string | null
          created_at: string
          created_by: string | null
          custom_data: Json
          descricao: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_logradouro: string | null
          endereco_numero: string | null
          endereco_uf: string | null
          finalidade: Database["public"]["Enums"]["imovel_finalidade"]
          id: string
          iptu: number | null
          latitude: number | null
          longitude: number | null
          mostrar_endereco_publico: boolean
          preco: number
          publicado: boolean
          publicado_em: string | null
          quartos: number | null
          slug: string
          status: Database["public"]["Enums"]["imovel_status"]
          suites: number | null
          tenant_id: string
          tipo: Database["public"]["Enums"]["imovel_tipo"]
          titulo: string
          updated_at: string
          vagas: number | null
        }
        Insert: {
          aceita_financiamento?: boolean
          aceita_permuta?: boolean
          area_total?: number | null
          area_util?: number | null
          banheiros?: number | null
          caracteristicas?: string[]
          codigo_interno?: string | null
          condominio?: number | null
          corretor_responsavel_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_data?: Json
          descricao?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_uf?: string | null
          finalidade?: Database["public"]["Enums"]["imovel_finalidade"]
          id?: string
          iptu?: number | null
          latitude?: number | null
          longitude?: number | null
          mostrar_endereco_publico?: boolean
          preco?: number
          publicado?: boolean
          publicado_em?: string | null
          quartos?: number | null
          slug: string
          status?: Database["public"]["Enums"]["imovel_status"]
          suites?: number | null
          tenant_id: string
          tipo?: Database["public"]["Enums"]["imovel_tipo"]
          titulo: string
          updated_at?: string
          vagas?: number | null
        }
        Update: {
          aceita_financiamento?: boolean
          aceita_permuta?: boolean
          area_total?: number | null
          area_util?: number | null
          banheiros?: number | null
          caracteristicas?: string[]
          codigo_interno?: string | null
          condominio?: number | null
          corretor_responsavel_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_data?: Json
          descricao?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_uf?: string | null
          finalidade?: Database["public"]["Enums"]["imovel_finalidade"]
          id?: string
          iptu?: number | null
          latitude?: number | null
          longitude?: number | null
          mostrar_endereco_publico?: boolean
          preco?: number
          publicado?: boolean
          publicado_em?: string | null
          quartos?: number | null
          slug?: string
          status?: Database["public"]["Enums"]["imovel_status"]
          suites?: number | null
          tenant_id?: string
          tipo?: Database["public"]["Enums"]["imovel_tipo"]
          titulo?: string
          updated_at?: string
          vagas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "imoveis_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      imovel_fotos: {
        Row: {
          capa: boolean
          created_at: string
          id: string
          imovel_id: string
          legenda: string | null
          ordem: number
          storage_path: string
          tenant_id: string
        }
        Insert: {
          capa?: boolean
          created_at?: string
          id?: string
          imovel_id: string
          legenda?: string | null
          ordem?: number
          storage_path: string
          tenant_id: string
        }
        Update: {
          capa?: boolean
          created_at?: string
          id?: string
          imovel_id?: string
          legenda?: string | null
          ordem?: number
          storage_path?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "imovel_fotos_imovel_id_fkey"
            columns: ["imovel_id"]
            isOneToOne: false
            referencedRelation: "imoveis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "imovel_fotos_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      imovel_portais: {
        Row: {
          ativo: boolean
          created_at: string
          external_id: string | null
          id: string
          imovel_id: string
          last_sync_at: string | null
          last_sync_message: string | null
          last_sync_status: string | null
          portal_slug: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          external_id?: string | null
          id?: string
          imovel_id: string
          last_sync_at?: string | null
          last_sync_message?: string | null
          last_sync_status?: string | null
          portal_slug: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          external_id?: string | null
          id?: string
          imovel_id?: string
          last_sync_at?: string | null
          last_sync_message?: string | null
          last_sync_status?: string | null
          portal_slug?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "imovel_portais_imovel_id_fkey"
            columns: ["imovel_id"]
            isOneToOne: false
            referencedRelation: "imoveis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "imovel_portais_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      lancamentos_financeiros: {
        Row: {
          categoria: string | null
          contrato_id: string | null
          corretor_id: string | null
          created_at: string
          created_by: string | null
          data_pagamento: string | null
          data_vencimento: string
          descricao: string
          id: string
          imovel_id: string | null
          observacoes: string | null
          status: Database["public"]["Enums"]["financeiro_status"]
          tenant_id: string
          tipo: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at: string
          valor: number
        }
        Insert: {
          categoria?: string | null
          contrato_id?: string | null
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_pagamento?: string | null
          data_vencimento?: string
          descricao: string
          id?: string
          imovel_id?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["financeiro_status"]
          tenant_id: string
          tipo: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria?: string | null
          contrato_id?: string | null
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_pagamento?: string | null
          data_vencimento?: string
          descricao?: string
          id?: string
          imovel_id?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["financeiro_status"]
          tenant_id?: string
          tipo?: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_financeiros_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_interacoes: {
        Row: {
          conteudo: string | null
          created_at: string
          id: string
          lead_id: string
          metadata: Json
          tenant_id: string
          tipo: Database["public"]["Enums"]["lead_interacao_tipo"]
          user_id: string | null
        }
        Insert: {
          conteudo?: string | null
          created_at?: string
          id?: string
          lead_id: string
          metadata?: Json
          tenant_id: string
          tipo: Database["public"]["Enums"]["lead_interacao_tipo"]
          user_id?: string | null
        }
        Update: {
          conteudo?: string | null
          created_at?: string
          id?: string
          lead_id?: string
          metadata?: Json
          tenant_id?: string
          tipo?: Database["public"]["Enums"]["lead_interacao_tipo"]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_interacoes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_mensagens: {
        Row: {
          autor_nome: string | null
          autor_tipo: string
          autor_user_id: string | null
          conteudo: string
          created_at: string
          id: string
          lead_id: string
          lida_em: string | null
          tenant_id: string
        }
        Insert: {
          autor_nome?: string | null
          autor_tipo?: string
          autor_user_id?: string | null
          conteudo: string
          created_at?: string
          id?: string
          lead_id: string
          lida_em?: string | null
          tenant_id: string
        }
        Update: {
          autor_nome?: string | null
          autor_tipo?: string
          autor_user_id?: string | null
          conteudo?: string
          created_at?: string
          id?: string
          lead_id?: string
          lida_em?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_mensagens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_mensagens_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          corretor_id: string | null
          created_at: string
          email: string | null
          id: string
          imovel_id: string | null
          ip: string | null
          mensagem: string | null
          nome: string
          origem: Database["public"]["Enums"]["lead_origem"]
          perdido_motivo: string | null
          status: Database["public"]["Enums"]["lead_status"]
          telefone: string | null
          tenant_id: string
          updated_at: string
          user_agent: string | null
        }
        Insert: {
          corretor_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          imovel_id?: string | null
          ip?: string | null
          mensagem?: string | null
          nome: string
          origem?: Database["public"]["Enums"]["lead_origem"]
          perdido_motivo?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          telefone?: string | null
          tenant_id: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          corretor_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          imovel_id?: string | null
          ip?: string | null
          mensagem?: string | null
          nome?: string
          origem?: Database["public"]["Enums"]["lead_origem"]
          perdido_motivo?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          telefone?: string | null
          tenant_id?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      modules: {
        Row: {
          core: boolean
          created_at: string
          depends_on: string[]
          descricao: string | null
          nome: string
          permissions: string[]
          requires_plan: string | null
          settings_schema: Json
          slug: string
          updated_at: string
          versao: string
        }
        Insert: {
          core?: boolean
          created_at?: string
          depends_on?: string[]
          descricao?: string | null
          nome: string
          permissions?: string[]
          requires_plan?: string | null
          settings_schema?: Json
          slug: string
          updated_at?: string
          versao?: string
        }
        Update: {
          core?: boolean
          created_at?: string
          depends_on?: string[]
          descricao?: string | null
          nome?: string
          permissions?: string[]
          requires_plan?: string | null
          settings_schema?: Json
          slug?: string
          updated_at?: string
          versao?: string
        }
        Relationships: [
          {
            foreignKeyName: "modules_requires_plan_fkey"
            columns: ["requires_plan"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["slug"]
          },
        ]
      }
      notification_prefs: {
        Row: {
          email_comissao: boolean
          email_contrato: boolean
          email_novo_lead: boolean
          email_visita: boolean
          inapp_novo_lead: boolean
          inapp_visita: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          email_comissao?: boolean
          email_contrato?: boolean
          email_novo_lead?: boolean
          email_visita?: boolean
          inapp_novo_lead?: boolean
          inapp_visita?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          email_comissao?: boolean
          email_contrato?: boolean
          email_novo_lead?: boolean
          email_visita?: boolean
          inapp_novo_lead?: boolean
          inapp_visita?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          lida_em: string | null
          link: string | null
          mensagem: string | null
          metadata: Json
          tenant_id: string
          tipo: string
          titulo: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          lida_em?: string | null
          link?: string | null
          mensagem?: string | null
          metadata?: Json
          tenant_id: string
          tipo: string
          titulo: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lida_em?: string | null
          link?: string | null
          mensagem?: string | null
          metadata?: Json
          tenant_id?: string
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          limites: Json
          modulos_incluidos: string[]
          nome: string
          preco_mensal: number
          slug: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          limites?: Json
          modulos_incluidos?: string[]
          nome: string
          preco_mensal?: number
          slug: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          limites?: Json
          modulos_incluidos?: string[]
          nome?: string
          preco_mensal?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      portal_feeds: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          last_pull_ip: string | null
          last_pull_ua: string | null
          last_pulled_at: string | null
          portal_slug: string
          tenant_id: string
          updated_at: string
          validation_message: string | null
          validation_status: string | null
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          last_pull_ip?: string | null
          last_pull_ua?: string | null
          last_pulled_at?: string | null
          portal_slug: string
          tenant_id: string
          updated_at?: string
          validation_message?: string | null
          validation_status?: string | null
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          last_pull_ip?: string | null
          last_pull_ua?: string | null
          last_pulled_at?: string | null
          portal_slug?: string
          tenant_id?: string
          updated_at?: string
          validation_message?: string | null
          validation_status?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          nome: string | null
          telefone: string | null
          tenant_id: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id: string
          nome?: string | null
          telefone?: string | null
          tenant_id?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          nome?: string | null
          telefone?: string | null
          tenant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tenant_api_keys: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          nome: string
          scopes: string[]
          tenant_id: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          nome: string
          scopes?: string[]
          tenant_id: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          nome?: string
          scopes?: string[]
          tenant_id?: string
        }
        Relationships: []
      }
      tenant_custom_fields: {
        Row: {
          chave: string
          created_at: string
          entidade: string
          id: string
          obrigatorio: boolean
          opcoes: string[]
          ordem: number
          rotulo: string
          tenant_id: string
          tipo: string
          updated_at: string
        }
        Insert: {
          chave: string
          created_at?: string
          entidade?: string
          id?: string
          obrigatorio?: boolean
          opcoes?: string[]
          ordem?: number
          rotulo: string
          tenant_id: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          chave?: string
          created_at?: string
          entidade?: string
          id?: string
          obrigatorio?: boolean
          opcoes?: string[]
          ordem?: number
          rotulo?: string
          tenant_id?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_custom_fields_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_domains: {
        Row: {
          created_at: string
          dominio: string
          id: string
          primario: boolean
          tenant_id: string
          updated_at: string
          verificado: boolean
          verification_token: string
        }
        Insert: {
          created_at?: string
          dominio: string
          id?: string
          primario?: boolean
          tenant_id: string
          updated_at?: string
          verificado?: boolean
          verification_token?: string
        }
        Update: {
          created_at?: string
          dominio?: string
          id?: string
          primario?: boolean
          tenant_id?: string
          updated_at?: string
          verificado?: boolean
          verification_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_domains_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_lead_settings: {
        Row: {
          last_assigned_corretor_id: string | null
          round_robin_enabled: boolean
          tenant_id: string
          updated_at: string
        }
        Insert: {
          last_assigned_corretor_id?: string | null
          round_robin_enabled?: boolean
          tenant_id: string
          updated_at?: string
        }
        Update: {
          last_assigned_corretor_id?: string | null
          round_robin_enabled?: boolean
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tenant_modules: {
        Row: {
          created_at: string
          enabled: boolean
          module_slug: string
          settings: Json
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          module_slug: string
          settings?: Json
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          module_slug?: string
          settings?: Json
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_modules_module_slug_fkey"
            columns: ["module_slug"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "tenant_modules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_pages: {
        Row: {
          conteudo_html: string
          created_at: string
          id: string
          meta_description: string | null
          ordem: number
          publicada: boolean
          slug: string
          tenant_id: string
          titulo: string
          updated_at: string
        }
        Insert: {
          conteudo_html?: string
          created_at?: string
          id?: string
          meta_description?: string | null
          ordem?: number
          publicada?: boolean
          slug: string
          tenant_id: string
          titulo: string
          updated_at?: string
        }
        Update: {
          conteudo_html?: string
          created_at?: string
          id?: string
          meta_description?: string | null
          ordem?: number
          publicada?: boolean
          slug?: string
          tenant_id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      tenant_site_settings: {
        Row: {
          contato_email: string | null
          contato_telefone: string | null
          contato_whatsapp: string | null
          cor_destaque: string | null
          created_at: string
          endereco: string | null
          facebook_url: string | null
          hero_cta_label: string | null
          hero_subtitulo: string | null
          hero_titulo: string | null
          instagram_url: string | null
          linkedin_url: string | null
          meta_description: string | null
          publicado: boolean
          sobre_html: string | null
          tenant_id: string
          updated_at: string
          youtube_url: string | null
        }
        Insert: {
          contato_email?: string | null
          contato_telefone?: string | null
          contato_whatsapp?: string | null
          cor_destaque?: string | null
          created_at?: string
          endereco?: string | null
          facebook_url?: string | null
          hero_cta_label?: string | null
          hero_subtitulo?: string | null
          hero_titulo?: string | null
          instagram_url?: string | null
          linkedin_url?: string | null
          meta_description?: string | null
          publicado?: boolean
          sobre_html?: string | null
          tenant_id: string
          updated_at?: string
          youtube_url?: string | null
        }
        Update: {
          contato_email?: string | null
          contato_telefone?: string | null
          contato_whatsapp?: string | null
          cor_destaque?: string | null
          created_at?: string
          endereco?: string | null
          facebook_url?: string | null
          hero_cta_label?: string | null
          hero_subtitulo?: string | null
          hero_titulo?: string | null
          instagram_url?: string | null
          linkedin_url?: string | null
          meta_description?: string | null
          publicado?: boolean
          sobre_html?: string | null
          tenant_id?: string
          updated_at?: string
          youtube_url?: string | null
        }
        Relationships: []
      }
      tenant_webhooks: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          eventos: string[]
          id: string
          nome: string
          secret: string
          tenant_id: string
          updated_at: string
          url: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          eventos?: string[]
          id?: string
          nome: string
          secret?: string
          tenant_id: string
          updated_at?: string
          url: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          eventos?: string[]
          id?: string
          nome?: string
          secret?: string
          tenant_id?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_webhooks_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          cnpj: string | null
          created_at: string
          creci_juridico: string | null
          dominio_proprio: string | null
          id: string
          nome: string
          plano_slug: string | null
          slug: string
          status: Database["public"]["Enums"]["tenant_status"]
          tema: Json
          updated_at: string
        }
        Insert: {
          cnpj?: string | null
          created_at?: string
          creci_juridico?: string | null
          dominio_proprio?: string | null
          id?: string
          nome: string
          plano_slug?: string | null
          slug: string
          status?: Database["public"]["Enums"]["tenant_status"]
          tema?: Json
          updated_at?: string
        }
        Update: {
          cnpj?: string | null
          created_at?: string
          creci_juridico?: string | null
          dominio_proprio?: string | null
          id?: string
          nome?: string
          plano_slug?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["tenant_status"]
          tema?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenants_plano_slug_fkey"
            columns: ["plano_slug"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["slug"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      visitas: {
        Row: {
          corretor_id: string | null
          created_at: string
          created_by: string | null
          data_hora: string
          duracao_min: number
          id: string
          imovel_id: string
          lead_id: string | null
          observacoes: string | null
          status: Database["public"]["Enums"]["visita_status"]
          tenant_id: string
          updated_at: string
        }
        Insert: {
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_hora: string
          duracao_min?: number
          id?: string
          imovel_id: string
          lead_id?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["visita_status"]
          tenant_id: string
          updated_at?: string
        }
        Update: {
          corretor_id?: string | null
          created_at?: string
          created_by?: string | null
          data_hora?: string
          duracao_min?: number
          id?: string
          imovel_id?: string
          lead_id?: string | null
          observacoes?: string | null
          status?: Database["public"]["Enums"]["visita_status"]
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      webhook_deliveries: {
        Row: {
          created_at: string
          delivered_at: string | null
          evento: string
          id: string
          last_error: string | null
          payload: Json
          response_body: string | null
          response_status: number | null
          status: string
          tenant_id: string
          tentativas: number
          webhook_id: string
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          evento: string
          id?: string
          last_error?: string | null
          payload: Json
          response_body?: string | null
          response_status?: number | null
          status?: string
          tenant_id: string
          tentativas?: number
          webhook_id: string
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          evento?: string
          id?: string
          last_error?: string | null
          payload?: Json
          response_body?: string | null
          response_status?: number | null
          status?: string
          tenant_id?: string
          tentativas?: number
          webhook_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_deliveries_webhook_id_fkey"
            columns: ["webhook_id"]
            isOneToOne: false
            referencedRelation: "tenant_webhooks"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_lead_round_robin: { Args: { _tenant_id: string }; Returns: string }
      current_tenant_id: { Args: { _user_id: string }; Returns: string }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enqueue_webhook: {
        Args: { _evento: string; _payload: Json; _tenant_id: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role_in_tenant: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _tenant_id: string
          _user_id: string
        }
        Returns: boolean
      }
      is_member_of_tenant: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      public_create_lead: {
        Args: {
          _email: string
          _imovel_id: string
          _mensagem: string
          _nome: string
          _telefone: string
        }
        Returns: string
      }
      public_create_tenant_lead: {
        Args: {
          _email: string
          _mensagem: string
          _nome: string
          _telefone: string
          _tenant_slug: string
        }
        Returns: string
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      tenant_modules_quota: {
        Args: { _tenant_id: string }
        Returns: {
          quota: number
          used: number
        }[]
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "admin"
        | "broker"
        | "juridico"
        | "financeiro"
        | "atendente"
      comissao_status: "a_pagar" | "paga" | "cancelada"
      contrato_status: "rascunho" | "ativo" | "encerrado" | "cancelado"
      contrato_tipo:
        | "venda"
        | "locacao"
        | "permuta"
        | "outro"
        | "parceria"
        | "administracao"
        | "prestacao_servico"
      financeiro_status: "pendente" | "pago" | "atrasado" | "cancelado"
      financeiro_tipo: "receita" | "despesa"
      imovel_finalidade: "venda" | "aluguel" | "temporada"
      imovel_status:
        | "rascunho"
        | "ativo"
        | "inativo"
        | "vendido"
        | "alugado"
        | "reservado"
      imovel_tipo:
        | "apartamento"
        | "casa"
        | "casa_condominio"
        | "sobrado"
        | "cobertura"
        | "flat"
        | "kitnet"
        | "terreno"
        | "sitio"
        | "chacara"
        | "fazenda"
        | "comercial_sala"
        | "comercial_loja"
        | "comercial_galpao"
        | "comercial_predio"
        | "outro"
      lead_interacao_tipo:
        | "nota"
        | "ligacao"
        | "whatsapp"
        | "email"
        | "visita"
        | "mudanca_etapa"
        | "atribuicao"
      lead_origem:
        | "site"
        | "whatsapp"
        | "portal"
        | "indicacao"
        | "manual"
        | "outro"
        | "api"
      lead_status:
        | "novo"
        | "contato"
        | "visita"
        | "proposta"
        | "ganho"
        | "perdido"
      parte_papel:
        | "comprador"
        | "vendedor"
        | "locador"
        | "locatario"
        | "fiador"
        | "procurador"
        | "outro"
      tenant_status: "trial" | "active" | "suspended" | "cancelled"
      visita_status:
        | "agendada"
        | "confirmada"
        | "realizada"
        | "cancelada"
        | "nao_compareceu"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: [
        "super_admin",
        "admin",
        "broker",
        "juridico",
        "financeiro",
        "atendente",
      ],
      comissao_status: ["a_pagar", "paga", "cancelada"],
      contrato_status: ["rascunho", "ativo", "encerrado", "cancelado"],
      contrato_tipo: [
        "venda",
        "locacao",
        "permuta",
        "outro",
        "parceria",
        "administracao",
        "prestacao_servico",
      ],
      financeiro_status: ["pendente", "pago", "atrasado", "cancelado"],
      financeiro_tipo: ["receita", "despesa"],
      imovel_finalidade: ["venda", "aluguel", "temporada"],
      imovel_status: [
        "rascunho",
        "ativo",
        "inativo",
        "vendido",
        "alugado",
        "reservado",
      ],
      imovel_tipo: [
        "apartamento",
        "casa",
        "casa_condominio",
        "sobrado",
        "cobertura",
        "flat",
        "kitnet",
        "terreno",
        "sitio",
        "chacara",
        "fazenda",
        "comercial_sala",
        "comercial_loja",
        "comercial_galpao",
        "comercial_predio",
        "outro",
      ],
      lead_interacao_tipo: [
        "nota",
        "ligacao",
        "whatsapp",
        "email",
        "visita",
        "mudanca_etapa",
        "atribuicao",
      ],
      lead_origem: [
        "site",
        "whatsapp",
        "portal",
        "indicacao",
        "manual",
        "outro",
        "api",
      ],
      lead_status: [
        "novo",
        "contato",
        "visita",
        "proposta",
        "ganho",
        "perdido",
      ],
      parte_papel: [
        "comprador",
        "vendedor",
        "locador",
        "locatario",
        "fiador",
        "procurador",
        "outro",
      ],
      tenant_status: ["trial", "active", "suspended", "cancelled"],
      visita_status: [
        "agendada",
        "confirmada",
        "realizada",
        "cancelada",
        "nao_compareceu",
      ],
    },
  },
} as const
