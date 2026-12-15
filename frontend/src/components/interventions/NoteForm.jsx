import { useState } from "react";
import { addNote } from "../../api/interventionApi.js";
import { getErrorMessage } from "../../utils/errors.js";
import Alert from "../common/Alert.jsx";
import Button from "../common/Button.jsx";
import TextareaField from "../common/TextareaField.jsx";

const MAX = 1000;

export default function NoteForm({ interventionId, onSaved, onConflict }) {
  const [texte, setTexte] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const clean = texte.trim();
    if (!clean) {
      setFieldError("La note ne peut pas être vide.");
      return;
    }
    setBusy(true);
    setError("");
    setFieldError("");
    try {
      await addNote(interventionId, clean);
      setTexte("");
      onSaved();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      if (err.response?.status === 409) onConflict(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="mt-6 space-y-3 border-t border-line pt-6">
      {error && <Alert variant="error">{error}</Alert>}
      <TextareaField
        label="Ajouter une note"
        id="note"
        rows={3}
        maxLength={MAX}
        value={texte}
        onChange={(e) => {
          setTexte(e.target.value);
          setFieldError("");
        }}
        error={fieldError}
      />
      <div className="flex items-center justify-between gap-4">
        <Button type="submit" disabled={busy}>
          {busy ? "Envoi…" : "Ajouter la note"}
        </Button>
        <p className={`text-xs ${texte.length >= MAX ? "font-semibold text-red-600" : "text-muted"}`}>
          {texte.length} / {MAX}
        </p>
      </div>
    </form>
  );
}
