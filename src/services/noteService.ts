import axios, { type AxiosResponse } from "axios";
import type { Note, NewNote } from "../types/note";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const TOKEN: string = import.meta.env.VITE_NOTEHUB_TOKEN;

const axiosInstance = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export async function fetchNotes({
  page,
  perPage,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> =
    await axiosInstance.get<FetchNotesResponse>("/notes", {
      params: {
        page,
        perPage,
        search,
      },
    });

  return response.data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const response: AxiosResponse<Note> = await axiosInstance.post<Note>(
    "/notes",
    note,
  );

  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await axiosInstance.delete<Note>(
    `/notes/${id}`,
  );

  return response.data;
}
