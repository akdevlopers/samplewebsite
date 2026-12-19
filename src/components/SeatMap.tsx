import { Fragment } from "react";
import { AISLE_AFTER_COL, SEAT_COLS, SEAT_ROWS } from "@/data/event";
import { rupees } from "@/lib/store";

type Props = {
  sold: Set<string>;
  selected: string[];
  fare: number;
  onToggle: (seat: string) => void;
};

export default function SeatMap({ sold, selected, fare, onToggle }: Props) {
  return (
    <div className="busmap">
      <div className="bus-front" aria-hidden="true">Driver</div>

      <div className="bus-grid" role="group" aria-label="Seat map">
        {SEAT_ROWS.map((row) => (
          <div className="bus-row" key={row}>
            <span className="row-label" aria-hidden="true">{row}</span>
            {SEAT_COLS.map((col) => {
              const seat = `${row}${col}`;
              const isSold = sold.has(seat);
              const isSelected = selected.includes(seat);
              const state = isSold ? "sold" : isSelected ? "selected" : "available";
              return (
                <Fragment key={seat}>
                  <button
                    type="button"
                    className={`bus-seat ${isSold ? "is-sold" : ""} ${isSelected ? "is-selected" : ""}`}
                    disabled={isSold}
                    aria-pressed={isSelected}
                    aria-label={`Seat ${seat}, ${rupees(fare)}, ${state}`}
                    onClick={() => onToggle(seat)}
                  >
                    {seat}
                  </button>
                  {col === AISLE_AFTER_COL ? <span className="aisle" aria-hidden="true" /> : null}
                </Fragment>
              );
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        <span className="legend-item"><i className="dot dot-free" />Available</span>
        <span className="legend-item"><i className="dot dot-selected" />Selected</span>
        <span className="legend-item"><i className="dot dot-sold" />Sold</span>
      </div>
    </div>
  );
}
