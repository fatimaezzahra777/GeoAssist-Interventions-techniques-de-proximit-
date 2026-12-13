import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { getProches, prendreEnCharge } from "../../api/interventionApi.js";
import { getErrorMessage } from "../../utils/errors.js";
import { useActiveMission } from "../../hooks/useActiveMission.js";
import { boundsAround } from "../../utils/geo.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import Field from "../../components/common/Field.jsx";
import MapView from "../../components/map/MapView.jsx";
import ResultCard from "../../components/technicien/ResultCard.jsx";

const CHIPS = [1, 5, 10, 25, 50];

export default function TechnicienSearchPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { active } = useActiveMission();
  const position = user.localisation?.coordinates ?? null;

  const [rayon, setRayon] = useState("5"); 
  const [fieldError, setFieldError] = useState("");
  const [results, setResults] = useState(null); 
  const [searchedRayon, setSearchedRayon] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [takingId, setTakingId] = useState(null);


  const ready = user.disponible && Boolean(position) && !active;
  const rayonNum = Number(rayon);
  const rayonValid = rayon !== "" && rayonNum >= 0.1 && rayonNum <= 50;

  const search = async (e) => {
    e.preventDefault();
    if (!rayonValid) {
      setFieldError("Le rayon doit être compris entre 0,1 et 50 km.");
      return;
    }
    setFieldError("");
    setError("");
    setBusy(true);
    try {
      setResults(await getProches(rayonNum));
      setSearchedRayon(rayonNum);
    } catch (err) {
      setResults(null);
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const takeOver = async (item) => {
    setTakingId(item._id);
    setError("");
    try {
      await prendreEnCharge(item._id, searchedRayon);
      navigate(`/technicien/missions/${item._id}`, {
        state: { flash: "Intervention prise en charge. Elle vous est maintenant affectée." },
      });
    } catch (err) {
      setError(getErrorMessage(err));
      setTakingId(null);
      if ([403, 409].includes(err.response?.status)) {
        try {
          setResults(await getProches(searchedRayon));
        } catch {
          setResults(null);
        }
      }
    }
  };

  const changeRayon = (value) => {
    setRayon(String(value));
    setFieldError("");
  };

  return (
    <section className="pt-6">
      <Eyebrow>Recherche</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Interventions <span className="text-brand">proches</span>.
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {!user.disponible && (
            <Alert>
              Vous êtes indisponible : activez votre disponibilité pour chercher.{" "}
              <Link to="/technicien" className="font-semibold underline">Aller à mon espace</Link>
            </Alert>
          )}
          {active && (
            <Alert>
              Vous avez déjà une mission active : <strong>{active.titre}</strong>. Terminez-la avant d'en prendre une autre.{" "}
              <Link to={`/technicien/missions/${active._id}`} className="font-semibold underline">Voir la mission</Link>
            </Alert>
          )}
          {!position && (
            <Alert>
              Enregistrez d'abord votre position.{" "}
              <Link to="/technicien" className="font-semibold underline">Aller à mon espace</Link>
            </Alert>
          )}

          <Card title="Rayon de recherche">
            <form onSubmit={search} noValidate className="space-y-5">
              <div className="flex flex-wrap items-end gap-4">
                <Field
                  label="Rayon (km)"
                  id="rayon"
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="50"
                  value={rayon}
                  onChange={(e) => changeRayon(e.target.value)}
                  error={fieldError}
                  className="w-40"
                />
                <div className="flex flex-wrap gap-2 pb-1">
                  {CHIPS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => changeRayon(c)}
                      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                        rayonNum === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                      }`}
                    >
                      {c} km
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min="0.1"
                max="50"
                step="0.1"
                value={rayonValid ? rayonNum : 5}
                onChange={(e) => changeRayon(e.target.value)}
                aria-label="Rayon de recherche"
                className="w-full accent-brand"
              />
              <Button type="submit" arrow disabled={!ready || busy}>
                {busy ? "Recherche…" : "Rechercher"}
              </Button>
            </form>
          </Card>

          {error && <Alert variant="error">{error}</Alert>}

          {results && results.length === 0 && (
            <EmptyState
              title="Aucune demande dans ce rayon"
              text={`Aucune intervention ouverte à moins de ${searchedRayon} km. Essayez un rayon plus grand.`}
            />
          )}

          {results && results.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted">
                {results.length} demande{results.length > 1 ? "s" : ""} dans un rayon de {searchedRayon} km, de la plus
                proche à la plus éloignée.
              </p>
              {results.map((item, i) => (
                <ResultCard
                  key={item._id}
                  rank={i + 1}
                  item={item}
                  onTake={takeOver}
                  taking={takingId === item._id}
                  disabled={takingId !== null || Boolean(active)}
                />
              ))}
            </div>
          )}

          {!results && !error && ready && (
            <p className="text-sm text-muted">Choisissez un rayon puis lancez la recherche.</p>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-6">
            <p className="mb-2 text-sm font-medium">Zone de recherche</p>
            <MapView
              className="h-80 lg:h-[26rem]"
              picked={position}
              circle={position && rayonValid ? { center: position, radiusKm: rayonNum } : null}
              fit={position ? (rayonValid ? boundsAround(position, rayonNum) : [position]) : []}
            />
            <p className="mt-2 text-xs text-muted">
              {position ? "Votre position et la zone de recherche." : "Aucune position enregistrée."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
