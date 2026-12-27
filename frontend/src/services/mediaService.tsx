import { useEffect, useState } from "react";
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

export async function checkApiHealth(): Promise<boolean> {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  return response.ok;
}

// TODO: ajouter la requête multipart vers POST /api/remove-background.

export async function deletebackground(file: File) {
  try {
    const form = new FormData();
    form.append("file", file);

    const fetchServer = await fetch(`${API_BASE_URL}/api/remove-background`, {
      method: "POST",
      body: form,
    });

    const response = await fetchServer;
    if (!response.ok) {
      throw new Error("Impossible d'exécuter l'action");
    }
    
    
    return response.blob();
  } catch (error) {
    console.log(error);
  }
}

