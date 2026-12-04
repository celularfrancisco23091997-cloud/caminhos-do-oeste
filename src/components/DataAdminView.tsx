import React, { useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';
import { saveCachedMunicipalities } from '../services/offlineStorage';
import { MunicipalityProfile } from '../types/tourism';
import { Dictionary } from '../utils/i18n';

interface DataAdminViewProps {
  municipalities: MunicipalityProfile[];
  onUpdateMunicipalities: (next: MunicipalityProfile[]) => void;
  onResetToBundledData: () => void;
  dict: Dictionary;
}

export const DataAdminView: React.FC<DataAdminViewProps> = ({
  municipalities,
  onUpdateMunicipalities,
  onResetToBundledData,
  dict,
}) => {
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const totalAttractions = municipalities.reduce(
    (acc, m) => acc + (Array.isArray(m.attractions) ? m.attractions.length : 0),
    0
  );

  const totalEvents = municipalities.reduce(
    (acc, m) => acc + (Array.isArray(m.events) ? m.events.length : 0),
    0
  );

  const handleSyncFromSupabase = async () => {
    setSyncMessage(null);

    if (!isSupabaseConfigured || !supabase) {
      setSyncMessage(
        'Supabase ainda não configurado neste ambiente. O aplicativo está operando com a base local verificada e cache offline.'
      );
      return;
    }

    setIsSyncing(true);
    try {
      const { data, error } = await supabase
        .from('municipalities')
        .select('payload')
        .order('name', { ascending: true });

      if (error) {
        setSyncMessage(`Falha ao consultar o Supabase: ${error.message}`);
        return;
      }

      if (!Array.isArray(data) || data.length === 0) {
        setSyncMessage(
          'Conexão com o Supabase ativa, mas nenhum registro foi retornado na tabela municipalities.'
        );
        return;
      }

      const parsedProfiles = data
        .map((row) => row?.payload as MunicipalityProfile | undefined)
        .filter((item): item is MunicipalityProfile =>
          Boolean(item && typeof item.slug === 'string' && typeof item.name === 'string')
        );

      if (parsedProfiles.length === 0) {
        setSyncMessage(
          'Os registros retornados pelo Supabase não possuem estrutura válida de município; nenhum dado local foi sobrescrito.'
        );
        return;
      }

      onUpdateMunicipalities(parsedProfiles);
      saveCachedMunicipalities(parsedProfiles);
      setSyncMessage(
        `Sincronização concluída: ${parsedProfiles.length} municípios atualizados e salvos no cache offline.`
      );
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Erro desconhecido';
      setSyncMessage(`Erro inesperado na sincronização: ${detail}`);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-[#173D36]">{dict.navAdmin}</h1>
        <p className="mt-1 text-xs leading-relaxed text-[#173D36]/80">
          {dict.dataIntegrityNotice}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">Municípios cadastrados</p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">{municipalities.length}</p>
          </div>

          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">Atrativos catalogados</p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">{totalAttractions}</p>
          </div>

          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">Eventos no calendário</p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">{totalEvents}</p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4 text-xs text-[#173D36]">
          <p className="font-semibold">
            Status do Supabase:{' '}
            {isSupabaseConfigured ? 'Configurado via variáveis de ambiente' : 'Não configurado (modo local/offline)'}
          </p>
          <p className="mt-1 text-[#173D36]/75">
            Para conectar uma base remota no futuro, configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no ambiente de build/deploy.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={isSyncing}
            onClick={handleSyncFromSupabase}
            className="rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5] transition hover:opacity-90 disabled:opacity-50"
          >
            {isSyncing ? 'Sincronizando...' : 'Sincronizar com Supabase'}
          </button>

          <button
            type="button"
            onClick={() => {
              onResetToBundledData();
              setSyncMessage('Cache local redefinido para a base oficial embutida no código.');
            }}
            className="rounded-xl border border-[#173D36]/25 bg-white px-4 py-2 text-xs font-semibold text-[#173D36] hover:bg-[#173D36]/10"
          >
            Restaurar base embutida
          </button>
        </div>

        {syncMessage && (
          <div className="mt-4 rounded-xl border border-[#173D36]/20 bg-[#173D36]/5 p-3 text-xs font-medium text-[#173D36]">
            {syncMessage}
          </div>
        )}
      </div>
    </section>
  );
};
