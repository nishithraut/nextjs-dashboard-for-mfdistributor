// Static data
const statsData = {
  totalInvestors: 3000,
  active: 1237,
  dormant: 1763,
  sip: {
    due: 267,
    expired: 30,
    cancelled: 324,
    ceased: 20,
  },
  lumpsum: {
    rolledOver: 12,
    rollingOver: 8,
  },
};

export default function InvestorStats() {
  return (
    <div className="bg-white rounded-lg shadow text-gray-900 p-4 py-1">
      {/* Top stats */}
      <div className="grid grid-cols-3 border-b text-center px-2 pb-2">
        <div className="py-2">
          <p className="text-lg font-bold">{statsData.totalInvestors}</p>
          <p className="text-xs text-gray-600">Total Investors</p>
        </div>
        <div className="py-2 border-l border-r">
          <p className="text-lg font-bold">{statsData.active}</p>
          <p className="text-xs text-gray-600">Active</p>
        </div>
        <div className="py-2">
          <p className="text-lg font-bold">{statsData.dormant}</p>
          <p className="text-xs text-gray-600">Dormant</p>
        </div>
      </div>

      {/* SIP Section */}
      <div className="pt-3 pb-6 px-2">
        <h3 className="font-semibold mb-2 text-sm">SIP</h3>
        <div className="grid grid-cols-2 gap-y-3">
          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.sip.due}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              DUE<br />in next 7 days
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.sip.expired}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              EXPIRED<br />in last 15 days
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.sip.cancelled}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              CANCELLED<br />in last 15 days
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.sip.ceased}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              CEASED<br />in last 15 days
            </p>
          </div>
        </div>
      </div>

      {/* Lumpsum Section */}
      <div className="pt-3 border-t border-gray-300 pt-4 px-2">
        <h3 className="font-semibold m-2 text-sm">LUMPSUM</h3>
        <div className="grid grid-cols-2 gap-y-3">
          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.lumpsum.rolledOver}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              FUNDS ROLLED OVER<br />in last 7 days
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="border border-blue-600 rounded px-2 py-0.5 text-sm font-bold text-blue-600">
              {statsData.lumpsum.rollingOver}
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              FUNDS ROLLING OVER<br />in last 15 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
