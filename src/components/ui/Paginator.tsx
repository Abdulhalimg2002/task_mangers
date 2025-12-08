import { Button } from "./button";


interface IProps {
  page: number;
  pageCount: number;
  total: number;
  isLoading: boolean;
  onClickPrev: () => void;
  onClickNext: () => void;
}

const Paginator = ({
  page,
  pageCount,
  onClickPrev,
  isLoading,
  total,
  onClickNext,
}: IProps) => {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 my-4">
      {/* Info Text */}
      <p className="text-sm sm:text-base text-white text-center">
        Page{" "}
        <span className="mx-1 font-semibold text-white">{page}</span> of{" "}
        <span className="mx-1 font-semibold text-white">{pageCount}</span> | Total{" "}
        <span className="mx-1 font-semibold text-white">{total}</span> Records
      </p>

      {/* Buttons */}
      <div className="flex gap-2 sm:gap-3">
        <Button
        variant={"loout"}
          type="button"
         
          disabled={page === 1 || isLoading}
          onClick={onClickPrev}
        >
          <svg
            className="w-3.5 h-3.5 me-1 sm:me-2 rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 5H1m0 0 4 4M1 5l4-4"
            />
          </svg>
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <Button
         variant={"loout"}
          type="button"
        
          disabled={page === pageCount || isLoading}
          onClick={onClickNext}
        >
          <span className="hidden sm:inline">Next</span>
          <svg
            className="w-3.5 h-3.5 ms-1 sm:ms-2 rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default Paginator;
