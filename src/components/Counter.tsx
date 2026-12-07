import React from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type CounterProps = {
  quantity: number;
  increment?: () => void;
  decrement: () => void;
  /** when true, hide the increment button (decrement-only mode) */
  hideIncrement?: boolean;
  valuePrefix?: string;
};

const Counter: React.FC<CounterProps> = ({
  quantity,
  increment,
  decrement,
  hideIncrement = false,
  valuePrefix,
}) => {
  return (
    <form className="shrink-0">
      <div className="relative flex items-center h-11">
        <button
          type="button"
          id="decrement-button"
          onClick={decrement}
          data-input-counter-decrement="quantity-input"
          className={
            hideIncrement
              ? 'bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 hover:bg-gray-200 border border-gray-300 rounded-xl w-11 h-11 flex items-center justify-center focus:ring-gray-100 dark:focus:ring-gray-700 focus:ring-2 focus:outline-none'
              : 'bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 hover:bg-gray-200 border border-gray-300 rounded-s-xl w-11 h-11 flex items-center justify-center focus:ring-gray-100 dark:focus:ring-gray-700 focus:ring-2 focus:outline-none'
          }
        >
          <svg
            className="w-3 h-3 text-gray-900 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 18 2"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M1 1h16"
            />
          </svg>
        </button>
        <input
          type="text"
          id="quantity-input"
          data-input-counter
          aria-describedby="helper-text-explanation"
          className="bg-gray-50 border-y border-x-0 border-gray-300 h-11 min-w-[60px] w-[76px] px-2 text-center text-gray-900 text-sm font-medium t-num focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="0"
          required
          value={valuePrefix ? `${quantity} ${valuePrefix}` : quantity}
        />
        {!hideIncrement && increment && (
          <button
            type="button"
            id="increment-button"
            onClick={increment}
            data-input-counter-increment="quantity-input"
            className="bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 hover:bg-gray-200 border border-gray-300 rounded-e-xl w-11 h-11 flex items-center justify-center focus:ring-gray-100 dark:focus:ring-gray-700 focus:ring-2 focus:outline-none"
          >
            <svg
              className="w-3 h-3 text-gray-900 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 18 18"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 1v16M1 9h16"
              />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
};
export default Counter;
