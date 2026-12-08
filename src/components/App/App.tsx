import { useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Toaster, toast } from "react-hot-toast";
import { useDebouncedCallback } from "use-debounce";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";
import NoteList from "../NoteList/NoteList";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import { createNote, deleteNote, fetchNotes } from "../../services/noteService";
import type { NewNote } from "../../types/note";
import css from "./App.module.css";

const PER_PAGE = 12;

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setDebouncedSearchTerm(value);
    setPage(1);
  }, 300);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["notes", page, debouncedSearchTerm],
    queryFn: () =>
      fetchNotes({
        page,
        perPage: PER_PAGE,
        search: debouncedSearchTerm.trim() || undefined,
      }),
    placeholderData: keepPreviousData,
  });

  const createNoteMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setPage(1);
      setIsModalOpen(false);
      toast.success("Note created successfully");
    },
    onError: () => {
      toast.error("Failed to create the note. Please try again.");
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      toast.success("Note deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete the note. Please try again.");
    },
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCreateNote = async (note: NewNote) => {
    await createNoteMutation.mutateAsync(note).catch(() => {
      // Errors are handled in the onError callback of the mutation.
    });
  };

  // Deleting the last note on the last page: move back one page.
  const handleDeleteNote = (id: string) => {
    const isLastNoteOnLastPage =
      notes.length === 1 && page === totalPages && page > 1;

    if (isLastNoteOnLastPage) {
      setPage(page - 1);
    }

    deleteNoteMutation.mutate(id);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchTerm} onChange={handleSearchChange} />

        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            currentPage={page}
            onPageChange={handlePageChange}
          />
        )}

        <button type="button" className={css.button} onClick={handleOpenModal}>
          Create note +
        </button>
      </header>

      {isPending && <p>Loading notes, please wait...</p>}

      {isError && error && (
        <p>Oops! Something went wrong while loading notes. {error.message}</p>
      )}

      {!isPending && !isError && notes.length > 0 && (
        <NoteList notes={notes} onDelete={handleDeleteNote} />
      )}

      {!isPending && !isError && notes.length === 0 && (
        <p>There are no notes yet.</p>
      )}

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <NoteForm onCancel={handleCloseModal} onSubmit={handleCreateNote} />
        </Modal>
      )}

      <Toaster />
    </div>
  );
}
