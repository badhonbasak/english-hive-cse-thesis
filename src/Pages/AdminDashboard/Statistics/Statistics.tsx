import { useEffect, useState, useMemo } from "react";
import { FiUsers } from "react-icons/fi";
import { MdOutlineIncompleteCircle } from "react-icons/md";
import { SiFuturelearn } from "react-icons/si";
import { FcLineChart, FcAreaChart } from "react-icons/fc";
import { AiFillDollarCircle } from "react-icons/ai";
import useLearnData from "../../../hooks/useLearnData/useLearnData";
import usePaymentData from "../../../hooks/usePaymentData/usePaymentData";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import DailyIncomeChart from "./DailyIncomeChart";
import RecentBooks from "./RecentBooks";

interface User {
  id: string;
}

interface Payment {
  amount: number;
}

const Statistics = () => {
  const [axiosSecure] = useAxiosSecure();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [allLearnData] = useLearnData();
  const [allPaymentData] = usePaymentData();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axiosSecure.get("/users/user");
        setAllUsers(res.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setIsLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [axiosSecure]);

  const totalAmount = useMemo(() => {
    return allPaymentData.reduce(
      (accumulator: number, currentPayment: Payment) => {
        return accumulator + currentPayment.amount;
      },
      0
    );
  }, [allPaymentData]);

  const StatCard = ({
    icon: Icon,
    title,
    value,
    chartIcon: ChartIcon,
    isLoading = false,
  }: {
    icon: React.ElementType;
    title: string;
    value: string | number;
    chartIcon: React.ElementType;
    isLoading?: boolean;
  }) => (
    <div className="group">
      <div className="relative h-full rounded-xl bg-gradient-to-br from-[#85CAA3] to-[#6BB98F] shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <div className="flex justify-center">
          <div className="-mt-8 inline-block rounded-full bg-gradient-to-br from-[#38A1AC] to-[#2A8A95] p-4 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="text-4xl" />
          </div>
        </div>
        <div className="p-6 bg-white/90 backdrop-blur-sm rounded-b-xl">
          <h3 className="mb-3 text-lg font-semibold text-gray-700">{title}</h3>
          {isLoading ? (
            <div className="h-8 w-24 bg-gray-200 rounded animate-pulse mb-4" />
          ) : (
            <h5 className="mb-4 text-3xl font-bold bg-gradient-to-r from-[#38A1AC] to-[#2A8A95] bg-clip-text text-transparent">
              {value}
            </h5>
          )}
          <div className="flex justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            <ChartIcon className="text-6xl" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="px-4 py-8 md:px-20 md:py-16 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <section className="mb-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <StatCard
              icon={FiUsers}
              title="Total Users"
              value={allUsers.length}
              chartIcon={FcLineChart}
              isLoading={isLoadingUsers}
            />
            <StatCard
              icon={SiFuturelearn}
              title="Total Units"
              value={allLearnData.length}
              chartIcon={FcAreaChart}
            />
            <StatCard
              icon={MdOutlineIncompleteCircle}
              title="Total Income"
              value={`$${totalAmount.toLocaleString()}`}
              chartIcon={AiFillDollarCircle}
            />
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 mb-10 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-gradient-to-b from-[#38A1AC] to-[#85CAA3] rounded-full" />
            <h1 className="text-2xl font-bold text-gray-800">Income Analytics</h1>
          </div>
          <DailyIncomeChart paymentData={allPaymentData} />
        </section>

        <section className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-gradient-to-b from-[#38A1AC] to-[#85CAA3] rounded-full" />
            <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          </div>
          <RecentBooks />
        </section>
      </div>
    </div>
  );
};

export default Statistics;