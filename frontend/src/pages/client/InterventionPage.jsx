import { Link, useSearchParams } from "react-router-dom";
import { getInterventions } from "../../api/interventionApi.js";
import { getSecteurs } from "../../api/secteursApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { STATUT_OPTIONS } from "../../utils/statuts.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import Button, { ButtonLink } from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import SelectField from "../../components/common/SelectField.jsx";
import InterventionRow from "../../components/interventions/InterventionRow.jsx";

export default function InterventionsPage() {
    const [params, setParams] = useSearchParams();
    const statut = params.get("statut") ?? "";
    const secteur = params.get("secteur") ?? "";
    const hasFilters = Boolean(statut || secteur);

    const secteursQuery = useAsync(() => getSecteurs());
    const { data: items, loading, error, reload } = useAsync(
        () => getInterventions({ statut, secteur }),
        [statut, secteur]
    );

    const setFilter = (key) => (e) => {
        const next = new URLSearchParams(params);
        if (e.target.value) next.set(key, e.target.value);
        else next.delete(key);
        setParams(next, { replace: true });
    };

    return (
        <section className="pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
            <Eyebrow>Mes interventions</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Suivez vos <span className="text-brand">pannes</span>.
            </h1>
            </div>
            <ButtonLink to="/client/interventions/nouveau" arrow>
            Signaler une panne
            </ButtonLink>
        </div>

        <div className="mt-8 flex flex-wrap items-end gap-4">
            <SelectField label="Statut" id="filtre-statut" value={statut} onChange={setFilter("statut")} className="w-full sm:w-56">
            <option value="">Tous les statuts</option>
            {STATUT_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
            ))}
            </SelectField>
            <SelectField label="Secteur" id="filtre-secteur" value={secteur} onChange={setFilter("secteur")} className="w-full sm:w-64">
            <option value="">Tous les secteurs</option>
            {(secteursQuery.data ?? []).map((s) => (
                <option key={s._id} value={s._id}>{s.code} · {s.libelle}{s.actif ? "" : " (inactif)"}</option>
            ))}
            </SelectField>
            {hasFilters && (
            <Button variant="outline" onClick={() => setParams({}, { replace: true })} className="px-5 py-3">
                Réinitialiser
            </Button>
            )}
        </div>

        <div className="mt-6 space-y-3">
            {error && (
            <Alert variant="error">
                <span>{error}</span>{" "}
                <button type="button" onClick={reload} className="font-semibold underline">Réessayer</button>
            </Alert>
            )}

            {loading && !items && [0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-3xl bg-white/70" />)}

            {items && items.length === 0 && !error && (
            hasFilters ? (
                <EmptyState title="Aucun résultat" text="Aucune intervention ne correspond à ces filtres.">
                <Button variant="outline" onClick={() => setParams({}, { replace: true })}>Réinitialiser les filtres</Button>
                </EmptyState>
            ) : (
                <EmptyState title="Aucune intervention" text="Signalez une panne sur l'un de vos sites pour démarrer.">
                <ButtonLink to="/client/interventions/nouveau" arrow>Signaler une panne</ButtonLink>
                </EmptyState>
            )
            )}

            {items && items.length > 0 && (
            <div className={`space-y-3 transition-opacity ${loading ? "opacity-60" : ""}`}>
                <p className="text-sm text-muted">
                {items.length} intervention{items.length > 1 ? "s" : ""}
                </p>
                {items.map((it) => (
                <InterventionRow key={it._id} intervention={it} />
                ))}
            </div>
            )}
        </div>
        <p className="mt-8 text-sm text-muted">
            Une panne concerne un site ? <Link to="/client/sites" className="font-semibold text-ink underline">Voir mes sites</Link>
        </p>
        </section>
  );
}