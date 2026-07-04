import { formatCurrency } from "../../utils/formatCurrency";
import { useState } from "react";

function HoldingsTable({
  holdings,
  selectedHoldings,
  setSelectedHoldings,
}) {
  const [showAll, setShowAll] =
    useState(false);

  const handleSelect = (holding) => {
    const alreadySelected =
      selectedHoldings.find(
        (item) =>
          item.id === holding.id
      );

    if (alreadySelected) {
      setSelectedHoldings(
        selectedHoldings.filter(
          (item) =>
            item.id !== holding.id
        )
      );
    } else {
      setSelectedHoldings([
        ...selectedHoldings,
        holding,
      ]);
    }
  };

  const handleSelectAll = () => {
    if (
      selectedHoldings.length ===
      holdings.length
    ) {
      setSelectedHoldings([]);
    } else {
      setSelectedHoldings(holdings);
    }
  };

  const displayedHoldings =
    showAll
      ? holdings
      : holdings.slice(0, 3);

  return (
   <div className="bg-[#111827] rounded-3xl p-8 shadow-2xl border border-slate-800 overflow-x-auto text-white">
      <h2 className="text-2xl font-bold mb-6">
        Holdings Table
      </h2>

      <table className="w-full min-w-[1000px]">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">
              <input
                type="checkbox"
                checked={
                  holdings.length > 0 &&
                  selectedHoldings.length ===
                    holdings.length
                }
                onChange={
                  handleSelectAll
                }
              />
            </th>

            <th className="py-3">
              Asset
            </th>

            <th className="py-3">
              Holdings
            </th>

            <th className="py-3">
              Avg Buy Price
            </th>

            <th className="py-3">
              Current Price
            </th>

            <th className="py-3">
              ST Gain
            </th>

            <th className="py-3">
              LT Gain
            </th>

            <th className="py-3">
              Amount To Sell
            </th>
          </tr>
        </thead>

        <tbody>
          {displayedHoldings.map(
            (item) => {
              const selected =
                selectedHoldings.some(
                  (holding) =>
                    holding.id ===
                    item.id
                );

              return (
               <tr
  key={item.id}
  className={`border-b transition-colors duration-200 ${
    selected
      ? "bg-blue-900/40"
      : "hover:bg-slate-800"
  }`}
>
                  <td className="py-4">
                    <input
                      type="checkbox"
                      checked={
                        selected
                      }
                      onChange={() =>
                        handleSelect(
                          item
                        )
                      }
                    />
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={item.logo}
                        alt={
                          item.coin
                        }
                        className="w-8 h-8 rounded-full"
                      />

                      <div>
                        <p className="font-semibold">
                          {
                            item.coin
                          }
                        </p>

                        <p className="text-gray-500 text-sm">
                          {
                            item.coinName
                          }
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    {
                      item.totalHoldings
                    }
                  </td>
<td className="relative group">
  <span>
    {formatCurrency(item.averageBuyPrice)}
  </span>

  <div
    className="
      absolute left-1/2 -translate-x-1/2 -top-12
      hidden group-hover:block
      bg-gray-100 text-gray-900
      text-sm font-medium
      px-3 py-2
      rounded-xl
      shadow-xl
      border border-gray-200
      whitespace-nowrap
      z-50
    "
  >
    ₹{item.averageBuyPrice.toLocaleString()}
  </div>
</td>


<td className="relative group">
  <span>
    {formatCurrency(item.currentPrice)}
  </span>

  <div
    className="
      absolute left-1/2 -translate-x-1/2 -top-12
      hidden group-hover:block
      bg-gray-100 text-gray-900
      text-sm font-medium
      px-3 py-2
      rounded-xl
      shadow-xl
      border border-gray-200
      whitespace-nowrap
      z-50
    "
  >
    ₹{item.currentPrice.toLocaleString()}
  </div>
</td>

<td
  className={`relative group ${
    item.stcg.gain < 0
      ? "text-red-500"
      : "text-green-600"
  }`}
>
  <span>
    {formatCurrency(item.stcg.gain)}
  </span>

  <div
    className="
      absolute left-1/2 -translate-x-1/2 -top-12
      hidden group-hover:block
      bg-gray-100 text-gray-900
      text-sm font-medium
      px-3 py-2
      rounded-xl
      shadow-xl
      border border-gray-200
      whitespace-nowrap
      z-50
    "
  >
    {item.stcg.gain < 0
      ? `-₹${Math.abs(
          item.stcg.gain
        ).toLocaleString()}`
      : `₹${item.stcg.gain.toLocaleString()}`}
  </div>
</td>

              <td
  className={`relative group ${
    item.ltcg.gain < 0
      ? "text-red-500"
      : "text-green-600"
  }`}
>
  <span>
    {formatCurrency(item.ltcg.gain)}
  </span>

  <div
    className="
      absolute left-1/2 -translate-x-1/2 -top-12
      hidden group-hover:block
      bg-gray-100 text-gray-900
      text-sm font-medium
      px-3 py-2
      rounded-xl
      shadow-xl
      border border-gray-200
      whitespace-nowrap
      z-50
    "
  >
    {item.ltcg.gain < 0
      ? `-₹${Math.abs(
          item.ltcg.gain
        ).toLocaleString()}`
      : `₹${item.ltcg.gain.toLocaleString()}`}
  </div>
</td>

                  <td>
                    {selected
                      ? item.totalHoldings
                      : "-"}
                  </td>
                </tr>
              );
            }
          )}
        </tbody>
      </table>

      {holdings.length > 3 && (
        <div className="mt-6">
          <button
            onClick={() =>
              setShowAll(
                !showAll
              )
            }
            className="text-blue-600 font-semibold underline hover:text-blue-800"
          >
            {showAll
              ? "Show Less"
              : "View All"}
          </button>
        </div>
      )}
    </div>
  );
}

export default HoldingsTable;