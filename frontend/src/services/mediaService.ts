const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000"
).replace(/\/$/, "");

type ApiErrorPayload = {
  message?: string;
  code?: string;
};

export class MediaApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, status: number, code = "API_ERROR") {
    super(message);
    this.name = "MediaApiError";
    this.status = status;
    this.code = code;
  }
}

async function readApiError(response: Response): Promise<MediaApiError> {
  let payload: ApiErrorPayload = {};

  try {
    payload = (await response.json()) as ApiErrorPayload;
  } catch {
    // The server may return an HTML error page or an empty response.
  }

  const fallbackMessages: Record<number, string> = {
    404: "La route de traitement est introuvable. Vérifiez le serveur backend.",
    413: "Le fichier est trop volumineux (maximum : 10 Mo).",
    415: "Ce format de fichier n'est pas pris en charge.",
    500: "Une erreur est survenue pendant le traitement de votre fichier.",
  };

  return new MediaApiError(
    payload.message ?? fallbackMessages[response.status] ?? "Impossible de traiter ce fichier.",
    response.status,
    payload.code,
  );
}

export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return response.ok;
  } catch {
    return false;
  }
}

export async function removeBackground(
  file: File,
  signal?: AbortSignal,
): Promise<Blob> {
  const form = new FormData();
  form.append("file", file);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/remove-background`, {
      method: "POST",
      body: form,
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new MediaApiError(
      "Impossible de joindre le serveur. Vérifiez que le backend est démarré.",
      0,
      "NETWORK_ERROR",
    );
  }

  if (!response.ok) {
    throw await readApiError(response);
  }

  const blob = await response.blob();
  if (!blob.size) {
    throw new MediaApiError(
      "Le serveur a renvoyé un fichier vide. Réessayez.",
      response.status,
      "EMPTY_RESPONSE",
    );
  }

  return blob;
}
