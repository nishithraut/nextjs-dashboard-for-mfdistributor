import TransactionSnapshot from "@/components/TranscationSnapshot";
import Todos from "@/components/TodoList";
import AssetsUnderManagement from "@/components/AssetsChart";
import MarketIndices from "@/components/MarketOverview";
import InvestOpp from "@/components/InvestOpp";
import InvestorStats from "@/components/InvestorStats";
import LeadsOverview from "@/components/LeadsOverview";
import Sidebar from "@/components/Sidebar";

export default function DashboardPage() {
  return (
    <div className="flex p-4 w-full bg-gray-100 min-h-screen">

      <div className="pr-3">
        <Sidebar/>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        <TransactionSnapshot />
        <Todos />
      </div>

      
      <div className="flex flex-col md:flex-row gap-4 w-full mt-4">
        <div className="flex-3">
          <AssetsUnderManagement />
        </div>
        <div className="flex-1">
          <MarketIndices />
        </div>
      </div>

      
      <div className="mt-5">
        <InvestOpp />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-7">
        <LeadsOverview />
        <InvestorStats />
      </div>
      </div>
      
    </div>
  );
}
