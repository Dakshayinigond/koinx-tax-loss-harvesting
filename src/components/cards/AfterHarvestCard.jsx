import { formatCurrency } from "../../utils/formatCurrency";
function AfterHarvestCard({ data }) {
  if (!data) {
    return (
      <div className="bg-blue-600 text-white rounded-3xl p-8">
        Loading...
      </div>
    );
  }

  const shortNet =
    data.shortTerm.profits -
    data.shortTerm.losses;

  const longNet =
    data.longTerm.profits -
    data.longTerm.losses;

  const realised = shortNet + longNet;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-3xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold mb-8">
        After Harvesting
      </h2>

      {/* Column Headers */}
      <div className="grid grid-cols-3 mb-6 text-gray-200 text-xl font-medium">
        <div></div>
        <div className="text-center">
          Short-term
        </div>
        <div className="text-center">
          Long-term
        </div>
      </div>

      {/* Profits */}
      <div className="grid grid-cols-3 mb-5 text-xl">
        <div>Profits</div>

        <div className="text-center">
         {formatCurrency(data.shortTerm.profits)}
        </div>

        <div className="text-center">
         {formatCurrency(data.longTerm.profits)}
        </div>
      </div>

      {/* Losses */}
      <div className="grid grid-cols-3 mb-5 text-xl">
        <div>Losses</div>

        <div className="text-center">
          {formatCurrency(data.shortTerm.losses)}
        </div>

        <div className="text-center">
         {formatCurrency(data.longTerm.losses)}
        </div>
      </div>

      {/* Net Capital Gains */}
      <div className="grid grid-cols-3 mb-10 text-xl">
        <div>Net Capital Gains</div>

        <div className="text-center">
         {formatCurrency(shortNet)}
        </div>

        <div className="text-center">
         {formatCurrency(longNet)}
        </div>
      </div>

      {/* Effective Capital Gains */}
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-semibold">
          Effective Capital Gains:
          <span className="ml-4 text-3xl font-bold">
           {formatCurrency(realised)}
          </span>
        </h3>
      </div>
    </div>
  );
}

export default AfterHarvestCard;