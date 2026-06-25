import Navbar from "@/components/dashboard/Navbar";
import DataTable from "@/components/dashboard/DataTable";
import ChatPopover from "@/components/dashboard/ChatPopover";

export default function DashboardPage(){
 return (
  <div className="min-h-screen bg-gray-100">
   <Navbar/>
   <main className="p-6"><DataTable/></main>
   <ChatPopover/>
  </div>
 );
}
