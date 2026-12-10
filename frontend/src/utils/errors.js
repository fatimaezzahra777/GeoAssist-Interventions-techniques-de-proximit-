export function getErrorMessage(err) {
    if (err.response) return err.response.data?.message || "Erreur du serveur";
    if (err.code === "ERR_NETWORK") return "Serveur injoignable.";
    return "Erreur inattendue.";
}
