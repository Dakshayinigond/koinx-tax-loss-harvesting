import { formatCurrency } from "../../utils/formatCurrency";

function PreHarvestCard({ data }) {
  if (!data) return null;

  const stNet =
    data.shortTerm.profits -
    data.shortTerm.losses;

  const ltNet =
    data.longTerm.profits -
    data.longTerm.losses;

  const realised = stNet + ltNet;

  return (
    <div className="bg-[#151827] text-white rounded-3xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold mb-8">
        Pre Harvesting
      </h2>

      {/* Headers */}
      <div className="grid grid-cols-3 mb-6 text-gray-300 text-xl font-medium">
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
          {formatCurrency(
            data.shortTerm.profits
          )}
        </div>

        <div className="text-center">
          {formatCurrency(
            data.longTerm.profits
          )}
        </div>
      </div>

      {/* Losses */}
      <div className="grid grid-cols-3 mb-5 text-xl">
        <div>Losses</div>

        <div className="text-center">
          {formatCurrency(
            data.shortTerm.losses
          )}
        </div>

        <div className="text-center">
          {formatCurrency(
            data.longTerm.losses
          )}
        </div>
      </div>

      {/* Net Capital Gains */}
      <div className="grid grid-cols-3 mb-10 text-xl">
        <div>Net Capital Gains</div>

        <div className="text-center">
          {formatCurrency(stNet)}
        </div>

        <div className="text-center">
          {formatCurrency(ltNet)}
        </div>
      </div>

      {/* Realised Capital Gains */}
      <div className="text-2xl font-semibold">
        Realised Capital Gains:
        <span className="ml-4 text-3xl font-bold">
          {formatCurrency(realised)}
        </span>
      </div>
    </div>
  );
}

export default PreHarvestCard;