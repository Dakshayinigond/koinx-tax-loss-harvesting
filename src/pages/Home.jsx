import { useEffect, useState } from "react";
import PreHarvestCard from "../components/cards/PreHarvestCard";
import AfterHarvestCard from "../components/cards/AfterHarvestCard";
import HoldingsTable from "../components/table/HoldingsTable";
import {
  getCapitalGains,
  getHoldings,
} from "../services/api";

function Home() {
  const [capitalGains, setCapitalGains] =
    useState(null);

  const [afterHarvest, setAfterHarvest] =
    useState(null);

  const [holdings, setHoldings] =
    useState([]);

  const [
    selectedHoldings,
    setSelectedHoldings,
  ] = useState([]);

  const [showNotes, setShowNotes] =
    useState(false);

  const [
    showHowItWorks,
    setShowHowItWorks,
  ] = useState(false);

  // Fetch APIs
  useEffect(() => {
    getCapitalGains().then((data) => {
      setCapitalGains(data);
      setAfterHarvest(data);
    });

    getHoldings().then((data) => {
      setHoldings(data);
    });
  }, []);

  // Update After Harvest Card
  useEffect(() => {
    if (!capitalGains) return;

    const updated = {
      shortTerm: {
        ...capitalGains.shortTerm,
      },
      longTerm: {
        ...capitalGains.longTerm,
      },
    };

    selectedHoldings.forEach((item) => {
      const stGain =
        item.stcg.gain;
      const ltGain =
        item.ltcg.gain;

      // Short-term
      if (stGain > 0) {
        updated.shortTerm.profits -=
          stGain;
      } else {
        updated.shortTerm.losses -=
          Math.abs(stGain);
      }

      // Long-term
      if (ltGain > 0) {
        updated.longTerm.profits -=
          ltGain;
      } else {
        updated.longTerm.losses -=
          Math.abs(ltGain);
      }
    });

    setAfterHarvest(updated);
  }, [
    selectedHoldings,
    capitalGains,
  ]);

  // Calculate gains
  const calculateRealised = (
    data
  ) => {
    if (!data) return 0;

    const stNet =
      data.shortTerm.profits -
      data.shortTerm.losses;

    const ltNet =
      data.longTerm.profits -
      data.longTerm.losses;

    return stNet + ltNet;
  };

  const savings =
    calculateRealised(
      capitalGains
    ) -
    calculateRealised(
      afterHarvest
    );

  // Loading
  if (
    !capitalGains ||
    holdings.length === 0
  ) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <h2 className="text-2xl font-bold">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-black
        via-[#070B1A]
        to-[#0D1326]
        text-white
        p-8
      "
    >
      <div className="max-w-[1500px] mx-auto">

        {/* Header */}
        <div className="flex items-center gap-6 mb-6">
          <h1 className="text-5xl font-bold">
            Tax Optimisation
          </h1>

          {/* How It Works */}
          <div
            className="relative"
            onMouseEnter={() =>
              setShowHowItWorks(true)
            }
            onMouseLeave={() =>
              setShowHowItWorks(false)
            }
          >
            <button className="text-blue-400 underline font-medium">
              How it works?
            </button>

            {showHowItWorks && (
              <div
                className="
                  absolute
                  top-10
                  left-1/2
                  -translate-x-1/2
                  w-[420px]
                  bg-white
                  text-black
                  rounded-xl
                  shadow-2xl
                  p-5
                  z-50
                "
              >
                {/* Arrow */}
                <div
                  className="
                    absolute
                    -top-3
                    left-1/2
                    -translate-x-1/2
                    w-0
                    h-0
                    border-l-[12px]
                    border-r-[12px]
                    border-b-[12px]
                    border-l-transparent
                    border-r-transparent
                    border-b-white
                  "
                />

                <ul className="list-disc ml-5 space-y-2">
                  <li>
                    Review your
                    capital gains and
                    losses in the
                    Pre Harvesting
                    card.
                  </li>

                  <li>
                    Select assets from
                    the holdings table
                    to simulate selling
                    them.
                  </li>

                  <li>
                    The After
                    Harvesting card
                    updates instantly
                    and displays the
                    revised gains and
                    losses.
                  </li>
                </ul>

                <p className="mt-4">
                  <span className="font-bold">
                    Tip:
                  </span>{" "}
                  Try different asset
                  combinations to
                  understand the impact
                  of tax-loss
                  harvesting.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div className="mb-8">
          <button
            onClick={() =>
              setShowNotes(
                !showNotes
              )
            }
            className="
              w-full
              bg-[#16213E]
              border
              border-blue-700
              text-white
              p-4
              rounded-xl
              flex
              justify-between
              items-center
              font-semibold
            "
          >
            <span>
              ⓘ Important Notes And
              Disclaimers
            </span>

            <span>
              {showNotes
                ? "▲"
                : "▼"}
            </span>
          </button>

          {showNotes && (
            <div
              className="
                bg-[#111827]
                border
                border-slate-700
                rounded-b-xl
                p-5
              "
            >
              <ul className="list-disc ml-6 space-y-2 text-slate-300">
                <li>
                  Tax calculations
                  shown are estimates.
                </li>

                <li>
                  Results may vary
                  according to current
                  tax regulations.
                </li>

                <li>
                  This application is
                  intended for
                  educational and
                  demonstration
                  purposes.
                </li>

                <li>
                  Consult a financial
                  advisor before making
                  investment decisions.
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <PreHarvestCard
            data={capitalGains}
          />

          <AfterHarvestCard
            data={afterHarvest}
          />
        </div>

        {/* Savings */}
        {selectedHoldings.length >
          0 &&
          savings > 0 && (
            <div
              className="
                bg-green-900/30
                border
                border-green-700
                text-green-300
                rounded-xl
                p-4
                mb-8
                font-semibold
              "
            >
              🎉 Your taxable
              capital gains are
              reduced by ₹
              {savings.toLocaleString()}
            </div>
          )}

        {/* Table */}
        <HoldingsTable
          holdings={holdings}
          selectedHoldings={
            selectedHoldings
          }
          setSelectedHoldings={
            setSelectedHoldings
          }
        />
      </div>
    </div>
  );
}

export default Home;