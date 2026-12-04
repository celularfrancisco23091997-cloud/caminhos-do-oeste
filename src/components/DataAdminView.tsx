import React, { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';
import { saveCachedMunicipalities } from '../services/offlineStorage';
import {
  AttractionCategory,
  MunicipalityProfile,
  TouristAttraction,
} from '../types/tourism';
import {
  displayTextOrFallback,
  parseMunicipalitiesJson,
  sanitizeTextInput,
  slugifyMunicipalityName,
} from '../utils/dataGuard';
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
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const [selectedSlug, setSelectedSlug] = useState<string>(
    () => municipalities[0]?.slug || ''
  );

  const selectedMunicipality =
    municipalities.find((m) => m.slug === selectedSlug) || municipalities[0];

  const [tagline, setTagline] = useState('');
  const [overview, setOverview] = useState('');
  const [historicalSummary, setHistoricalSummary] = useState('');
  const [culturalHighlights, setCulturalHighlights] = useState('');
  const [gastronomyNotes, setGastronomyNotes] = useState('');
  const [accessRoutes, setAccessRoutes] = useState('');
  const [officialTourismContact, setOfficialTourismContact] = useState('');

  // Estado para adicionar ou alterar lugar/atrativo local
  const [editingAttractionId, setEditingAttractionId] = useState<string | null>(null);
  const [attrName, setAttrName] = useState('');
  const [attrCategory, setAttrCategory] =
    useState<AttractionCategory>('natureza_ecoturismo');
  const [attrShortDesc, setAttrShortDesc] = useState('');
  const [attrHistory, setAttrHistory] = useState('');
  const [attrLocation, setAttrLocation] = useState('');
  const [attrHours, setAttrHours] = useState('');
  const [attrFee, setAttrFee] = useState('');
  const [attrSource, setAttrSource] = useState('');

  useEffect(() => {
    if (!selectedMunicipality) return;
    setTagline(selectedMunicipality.tagline);
    setOverview(selectedMunicipality.overview);
    setHistoricalSummary(selectedMunicipality.historicalSummary);
    setCulturalHighlights(selectedMunicipality.culturalHighlights);
    setGastronomyNotes(selectedMunicipality.gastronomyNotes);
    setAccessRoutes(selectedMunicipality.accessRoutes);
    setOfficialTourismContact(selectedMunicipality.officialTourismContact);
    setEditingAttractionId(null);
    setAttrName('');
    setAttrShortDesc('');
    setAttrHistory('');
    setAttrLocation('');
    setAttrHours('');
    setAttrFee('');
    setAttrSource('');
  }, [selectedMunicipality]);

  const totalAttractions = municipalities.reduce(
    (acc, m) => acc + (Array.isArray(m.attractions) ? m.attractions.length : 0),
    0
  );

  const totalEvents = municipalities.reduce(
    (acc, m) => acc + (Array.isArray(m.events) ? m.events.length : 0),
    0
  );

  const persistList = (nextList: MunicipalityProfile[], msg: string) => {
    onUpdateMunicipalities(nextList);
    saveCachedMunicipalities(nextList);
    setStatusMessage(msg);
  };

  const handleJsonFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const result = parseMunicipalitiesJson(text, municipalities);
      if (!result.ok) {
        setStatusMessage(result.message);
        return;
      }
      persistList(result.municipalities, result.message);
    } catch {
      setStatusMessage('Não foi possível ler o arquivo selecionado.');
    } finally {
      e.target.value = '';
    }
  };

  const handleExportJson = () => {
    const jsonString = JSON.stringify(municipalities, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'caminhos-do-oeste-municipios.json';
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage(
      'Arquivo JSON exportado com sucesso (caminhos-do-oeste-municipios.json).'
    );
  };

  const handleSaveMunicipalityEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMunicipality) return;

    const updatedList = municipalities.map((m) =>
      m.slug === selectedMunicipality.slug
        ? {
            ...m,
            tagline: sanitizeTextInput(tagline, m.tagline),
            overview: sanitizeTextInput(overview, m.overview),
            historicalSummary: sanitizeTextInput(
              historicalSummary,
              m.historicalSummary
            ),
            culturalHighlights: sanitizeTextInput(
              culturalHighlights,
              m.culturalHighlights
            ),
            gastronomyNotes: sanitizeTextInput(gastronomyNotes, m.gastronomyNotes),
            accessRoutes: sanitizeTextInput(accessRoutes, m.accessRoutes),
            officialTourismContact: sanitizeTextInput(
              officialTourismContact,
              m.officialTourismContact
            ),
            dataVerificationNote:
              'Dados atualizados pelo administrador no painel local (verifique fontes oficiais antes de publicar).',
          }
        : m
    );

    persistList(
      updatedList,
      `Alterações de ${selectedMunicipality.name} salvas no cache offline.`
    );
  };

  const handleStartEditAttraction = (attr: TouristAttraction) => {
    setEditingAttractionId(attr.id);
    setAttrName(attr.name);
    setAttrCategory(attr.category);
    setAttrShortDesc(attr.shortDescription);
    setAttrHistory(attr.fullHistoryAndContext);
    setAttrLocation(attr.addressOrLocation);
    setAttrHours(attr.visitingHours);
    setAttrFee(attr.entryFee);
    setAttrSource(attr.lastVerifiedSource);
  };

  const handleSaveAttraction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMunicipality) return;

    const cleanName = attrName.trim();
    if (!cleanName) {
      setStatusMessage('Informe o nome do lugar ou atrativo local.');
      return;
    }

    const attractionId =
      editingAttractionId ||
      `${selectedMunicipality.slug}-${slugifyMunicipalityName(cleanName) || 'lugar'}-${Date.now()}`;

    const newOrUpdatedAttraction: TouristAttraction = {
      id: attractionId,
      municipalitySlug: selectedMunicipality.slug,
      name: cleanName,
      category: attrCategory,
      shortDescription: sanitizeTextInput(attrShortDesc),
      fullHistoryAndContext: sanitizeTextInput(attrHistory),
      addressOrLocation: sanitizeTextInput(
        attrLocation,
        `${selectedMunicipality.name} - MT`
      ),
      coordinates: selectedMunicipality.coordinates,
      visitingHours: sanitizeTextInput(attrHours),
      entryFee: sanitizeTextInput(attrFee),
      accessibilityNotes: 'Informação ainda não verificada.',
      officialContact: sanitizeTextInput(
        selectedMunicipality.officialTourismContact
      ),
      media: [],
      lastVerifiedSource: sanitizeTextInput(
        attrSource,
        'Registro inserido/editado no painel administrativo'
      ),
    };

    const updatedList = municipalities.map((m) => {
      if (m.slug !== selectedMunicipality.slug) return m;
      const exists = m.attractions.some((a) => a.id === attractionId);
      const nextAttractions = exists
        ? m.attractions.map((a) =>
            a.id === attractionId ? newOrUpdatedAttraction : a
          )
        : [...m.attractions, newOrUpdatedAttraction];

      return {
        ...m,
        attractions: nextAttractions,
      };
    });

    persistList(
      updatedList,
      editingAttractionId
        ? `Lugar "${cleanName}" atualizado em ${selectedMunicipality.name}.`
        : `Novo lugar "${cleanName}" adicionado em ${selectedMunicipality.name}.`
    );

    setEditingAttractionId(null);
    setAttrName('');
    setAttrShortDesc('');
    setAttrHistory('');
    setAttrLocation('');
    setAttrHours('');
    setAttrFee('');
    setAttrSource('');
  };

  const handleSyncFromSupabase = async () => {
    setStatusMessage(null);

    if (!isSupabaseConfigured || !supabase) {
      setStatusMessage(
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
        setStatusMessage(`Falha ao consultar o Supabase: ${error.message}`);
        return;
      }

      if (!Array.isArray(data) || data.length === 0) {
        setStatusMessage(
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
        setStatusMessage(
          'Os registros retornados pelo Supabase não possuem estrutura válida de município; nenhum dado local foi sobrescrito.'
        );
        return;
      }

      persistList(
        parsedProfiles,
        `Sincronização concluída: ${parsedProfiles.length} municípios atualizados e salvos no cache offline.`
      );
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Erro desconhecido';
      setStatusMessage(`Erro inesperado na sincronização: ${detail}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const categories = Object.keys(dict.categories) as AttractionCategory[];

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-[#173D36]">{dict.navAdmin}</h1>
        <p className="mt-1 text-xs leading-relaxed text-[#173D36]/80">
          {dict.dataIntegrityNotice}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">
              Municípios cadastrados
            </p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">
              {municipalities.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">
              Lugares e atrativos
            </p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">
              {totalAttractions}
            </p>
          </div>

          <div className="rounded-xl border border-[#173D36]/15 bg-[#F8F8F5] p-4">
            <p className="text-xs font-semibold text-[#173D36]/70">
              Eventos no calendário
            </p>
            <p className="mt-1 text-2xl font-bold text-[#173D36]">{totalEvents}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label className="cursor-pointer rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5] transition hover:opacity-90">
            Importar arquivo JSON
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleJsonFileUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleExportJson}
            className="rounded-xl border border-[#173D36]/25 bg-white px-4 py-2 text-xs font-semibold text-[#173D36] hover:bg-[#173D36]/10"
          >
            Exportar JSON completo
          </button>

          <button
            type="button"
            disabled={isSyncing}
            onClick={handleSyncFromSupabase}
            className="rounded-xl border border-[#173D36]/25 bg-white px-4 py-2 text-xs font-semibold text-[#173D36] hover:bg-[#173D36]/10 disabled:opacity-50"
          >
            {isSyncing ? 'Sincronizando...' : 'Sincronizar Supabase'}
          </button>

          <button
            type="button"
            onClick={() => {
              onResetToBundledData();
              setStatusMessage(
                'Cache local redefinido para a base oficial embutida no código.'
              );
            }}
            className="rounded-xl border border-[#173D36]/25 bg-white px-4 py-2 text-xs font-semibold text-[#173D36] hover:bg-[#173D36]/10"
          >
            Restaurar base embutida
          </button>
        </div>

        {statusMessage && (
          <div className="mt-4 rounded-xl border border-[#173D36]/20 bg-[#173D36]/5 p-3 text-xs font-medium text-[#173D36]">
            {statusMessage}
          </div>
        )}
      </div>

      {selectedMunicipality && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveMunicipalityEdit}
            className="space-y-4 rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm"
          >
            <div>
              <h2 className="text-lg font-bold text-[#173D36]">
                Editar dados do município
              </h2>
              <p className="text-xs text-[#173D36]/75">
                Selecione o município para corrigir textos gerais e salvar no cache local.
              </p>
            </div>

            <div>
              <label
                htmlFor="admin-muni-select"
                className="mb-1 block text-xs font-semibold text-[#173D36]"
              >
                Município
              </label>
              <select
                id="admin-muni-select"
                value={selectedMunicipality.slug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36]"
              >
                {municipalities.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name} ({m.microregion})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                Chamada / Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                Visão geral
              </label>
              <textarea
                rows={3}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                História
              </label>
              <textarea
                rows={3}
                value={historicalSummary}
                onChange={(e) => setHistoricalSummary(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                Cultura e tradições
              </label>
              <textarea
                rows={2}
                value={culturalHighlights}
                onChange={(e) => setCulturalHighlights(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                Gastronomia e acessos
              </label>
              <textarea
                rows={2}
                value={gastronomyNotes}
                onChange={(e) => setGastronomyNotes(e.target.value)}
                placeholder="Gastronomia"
                className="mb-2 w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
              <input
                type="text"
                value={accessRoutes}
                onChange={(e) => setAccessRoutes(e.target.value)}
                placeholder="Rotas de acesso (BR / MT)"
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#173D36]">
                Contato oficial
              </label>
              <input
                type="text"
                value={officialTourismContact}
                onChange={(e) => setOfficialTourismContact(e.target.value)}
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5] hover:opacity-90"
            >
              Salvar alterações do município
            </button>
          </form>

          <div className="space-y-4 rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-[#173D36]">
                Lugares e atrativos locais — {selectedMunicipality.name}
              </h2>
              <p className="text-xs text-[#173D36]/75">
                Adicione novos lugares locais ou clique em editar em um atrativo existente.
              </p>
            </div>

            <div className="max-h-52 space-y-2 overflow-y-auto rounded-xl border border-[#173D36]/10 bg-[#F8F8F5] p-3">
              {selectedMunicipality.attractions.length === 0 ? (
                <p className="text-xs text-[#173D36]/75">
                  Nenhum lugar cadastrado neste município ainda.
                </p>
              ) : (
                selectedMunicipality.attractions.map((attr) => (
                  <div
                    key={attr.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white p-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#173D36]">
                        {displayTextOrFallback(attr.name)}
                      </p>
                      <p className="text-[11px] text-[#173D36]/70">
                        {dict.categories[attr.category]} ·{' '}
                        {displayTextOrFallback(attr.addressOrLocation)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStartEditAttraction(attr)}
                      className="rounded-lg border border-[#173D36]/20 px-2.5 py-1 text-[11px] font-semibold text-[#173D36] hover:bg-[#173D36]/10"
                    >
                      Editar
                    </button>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSaveAttraction} className="space-y-3">
              <p className="text-xs font-bold text-[#173D36]">
                {editingAttractionId
                  ? 'Editando lugar selecionado'
                  : 'Adicionar novo lugar / atrativo local'}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={attrName}
                  onChange={(e) => setAttrName(e.target.value)}
                  placeholder="Nome do lugar (ex.: Praça, Cachoeira, Museu)"
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                />
                <select
                  value={attrCategory}
                  onChange={(e) =>
                    setAttrCategory(e.target.value as AttractionCategory)
                  }
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {dict.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={attrShortDesc}
                onChange={(e) => setAttrShortDesc(e.target.value)}
                placeholder="Descrição curta do lugar"
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />

              <textarea
                rows={2}
                value={attrHistory}
                onChange={(e) => setAttrHistory(e.target.value)}
                placeholder="Contexto histórico ou características locais"
                className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={attrLocation}
                  onChange={(e) => setAttrLocation(e.target.value)}
                  placeholder="Endereço / localização"
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                />
                <input
                  type="text"
                  value={attrHours}
                  onChange={(e) => setAttrHours(e.target.value)}
                  placeholder="Horário de visitação"
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={attrFee}
                  onChange={(e) => setAttrFee(e.target.value)}
                  placeholder="Ingresso (ex.: Gratuito)"
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                />
                <input
                  type="text"
                  value={attrSource}
                  onChange={(e) => setAttrSource(e.target.value)}
                  placeholder="Fonte de verificação oficial"
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5] hover:opacity-90"
                >
                  {editingAttractionId ? 'Salvar lugar editado' : 'Adicionar lugar'}
                </button>

                {editingAttractionId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAttractionId(null);
                      setAttrName('');
                      setAttrShortDesc('');
                      setAttrHistory('');
                      setAttrLocation('');
                      setAttrHours('');
                      setAttrFee('');
                      setAttrSource('');
                    }}
                    className="rounded-xl border border-[#173D36]/25 px-3 py-2 text-xs font-semibold text-[#173D36]"
                  >
                    Cancelar edição
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
