import ReactPaginateModule from "react-paginate";
import type { ComponentType } from "react";
import type { ReactPaginateProps } from "react-paginate";
import css from "./Pagination.module.css";

type ReactPaginateComponent = ComponentType<ReactPaginateProps>;

const ReactPaginate: ReactPaginateComponent =
  typeof ReactPaginateModule === "function"
    ? ReactPaginateModule
    : (ReactPaginateModule as unknown as { default: ReactPaginateComponent })
        .default;

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  if (pageCount <= 1) {
    return null;
  }

  const handlePageChange = (selectedItem: { selected: number }) => {
    onPageChange(selectedItem.selected + 1);
  };

  return (
    <ReactPaginate
      pageCount={pageCount}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      previousLabel="←"
      nextLabel="→"
      breakLabel="…"
      forcePage={currentPage - 1}
      onPageChange={handlePageChange}
      containerClassName={css.pagination}
      activeClassName={css.active}
      renderOnZeroPageCount={null}
    />
  );
}
