'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function InvestorsPage() {
  const searchParams = useSearchParams();
  const schemeFilter = searchParams.get("scheme");

  const [investors, setInvestors] = useState([]);

  useEffect(() => {
    fetch("/mock.json")
      .then((res) => res.json())
      .then((data) => {
        if (schemeFilter) {
          const filtered = data
            .map((inv) => {
              const relevantTxns = inv.transactions.filter(
                (txn) => txn.scheme === schemeFilter
              );

              if (relevantTxns.length === 0) return null;

              const total = relevantTxns.reduce((sum, txn) => {
                return sum + (txn.type === "buy" ? txn.amount : -txn.amount);
              }, 0);

              return {
                ...inv,
                transactions: relevantTxns,
                totalAmount: total,
              };
            })
            .filter(Boolean);

          setInvestors(filtered);
        } else {
          const allData = data.map((inv) => {
            const schemeTotals = inv.transactions.reduce((acc, txn) => {
              if (!acc[txn.scheme]) acc[txn.scheme] = 0;
              acc[txn.scheme] += txn.type === "buy" ? txn.amount : -txn.amount;
              return acc;
            }, {});
            return { ...inv, schemeTotals };
          });
          setInvestors(allData);
        }
      });
  }, [schemeFilter]);

  return (
    <div className="flex p-4 w-full bg-gray-100 min-h-screen">
      
      <div className="pr-3">
        <Sidebar />
      </div>

      
      <div className="flex-1">
        <div className="bg-white shadow rounded-lg p-4 w-full text-gray-900">
          <h2 className="text-xl font-semibold mb-4">
            {schemeFilter ? `Investors in "${schemeFilter}"` : "All Investors"}
          </h2>

          {investors.length === 0 ? (
            <p className="text-gray-600">No investors found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {investors.map((inv) => (
                <div
                  key={inv.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <p className="font-semibold">{inv.name}</p>
                  {schemeFilter ? (
                    <p className="text-sm text-gray-700">
                      Total Amount: ₹{inv.totalAmount.toLocaleString()}
                    </p>
                  ) : (
                    <div className="mt-2 space-y-1">
                      {Object.entries(inv.schemeTotals).map(([scheme, amt]) => (
                        <p
                          key={scheme}
                          className="text-sm text-gray-700 flex justify-between"
                        >
                          <span>{scheme}</span>
                          <span>₹{amt.toLocaleString()}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
