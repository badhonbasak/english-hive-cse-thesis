import React, { useState, useEffect } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { MdDelete, MdRefresh, MdDownload, MdSearch } from "react-icons/md";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { Helmet } from "react-helmet-async";
import SectionTitle from "../../Components/SectionTitle/SectionTitle";
import LazyLoader from "../../Components/LazyLoader/LazyLoader";
import toast from "react-hot-toast";

interface PaymentData {
  _id: string;
  name: string;
  email: string;
  transactionId: string;
  date: string;
  amount?: number;
}

const AllPayments: React.FC = () => {
  const [data, setData] = useState<PaymentData[]>([]);
  const [filteredData, setFilteredData] = useState<PaymentData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [axiosSecure] = useAxiosSecure();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [itemToDeleteId, setItemToDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [data, searchQuery, filterStatus, startDate, endDate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axiosSecure.get<PaymentData[]>("/payment/payment");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...data];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.transactionId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    // if (filterStatus !== "all") {
    //   filtered = filtered.filter((item) => item.status === filterStatus);
    // }

    // Date range filter
    if (startDate) {
      filtered = filtered.filter(
        (item) => new Date(item.date) >= new Date(startDate)
      );
    }
    if (endDate) {
      filtered = filtered.filter(
        (item) => new Date(item.date) <= new Date(endDate)
      );
    }

    setFilteredData(filtered);
  };

  const handleDelete = (idToDelete: string) => {
    setDeleteConfirmationOpen(true);
    setItemToDeleteId(idToDelete);
  };

  const confirmDelete = async () => {
    if (itemToDeleteId) {
      setDeleteLoading(true);
      try {
        await axiosSecure.delete(`/payment/payment/${itemToDeleteId}`);
        setData((prevData) =>
          prevData.filter((item) => item._id !== itemToDeleteId)
        );
        toast.success("Payment deleted successfully!");
        setDeleteConfirmationOpen(false);
      } catch (error) {
        console.error("Error deleting data:", error);
        toast.error("Failed to delete payment");
      } finally {
        setDeleteLoading(false);
      }
    }
  };

  const downloadCSV = () => {
    if (filteredData.length === 0) {
      toast.error("No data to export");
      return;
    }

    const headers = [
      "Name",
      "Email",
      "Transaction ID",
      "Date",
      "Amount",
    ];
    const csvContent = [
      headers.join(","),
      ...filteredData.map((row) =>
        [
          row.name,
          row.email,
          row.transactionId,
          row.date,
          row.amount || "N/A",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `payments_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    toast.success("Data exported successfully!");
  };

  // Calculate statistics
  const totalPayments = data.length;
  const totalAmount = data.reduce((sum, item) => sum + (item.amount || 0), 0);
  // const completedPayments = data.filter(
  //   (item) => item.status === "Completed" || !item.status
  // ).length;
  // const pendingPayments = data.filter(
  //   (item) => item.status === "Pending"
  // ).length;

  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", width: 170, flex: 1 },
    { field: "email", headerName: "Email", width: 200, flex: 1 },
    {
      field: "transactionId",
      headerName: "Transaction ID",
      width: 180,
      flex: 1,
    },
    {
      field: "date",
      headerName: "Date",
      width: 150,
      flex: 1,
      renderCell: (params) => new Date(params.value).toLocaleDateString(),
    },
    {
      field: "amount",
      headerName: "Amount",
      width: 120,
      flex: 1,
      renderCell: (params) => `$${(params.value || 0).toFixed(2)}`,
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      flex: 1,
      renderCell: (params) => {
        const status = params.value || "Completed";
        return (
          <div
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              status === "Completed"
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {status}
          </div>
        );
      },
    },
    {
      field: "delete",
      headerName: "Action",
      width: 100,
      flex: 1,
      sortable: false,
      renderCell: (params: any) => (
        <button
          onClick={() => handleDelete(params.row._id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="Delete"
        >
          <MdDelete className="text-xl" />
        </button>
      ),
    },
  ];

  if (loading) {
    return <LazyLoader />;
  }

  return (
    <div>
      <Helmet>
        <title>All Payments | Admin dashboard | English Hive</title>
      </Helmet>

      <div
        className="px-4 mx-auto py-8 md:px-8 lg:px-20 md:py-12"
        style={{ backgroundColor: "#f5f9f8" }}
      >
        <SectionTitle titleLetter="All " titleWord="Payments"></SectionTitle>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10 mb-8">
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#359fac" }}
          >
            <p className="text-gray-500 text-sm font-medium">Total Payments</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {totalPayments}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#95d3a2" }}
          >
            <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              ${totalAmount.toFixed(2)}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#359fac" }}
          >
            <p className="text-gray-500 text-sm font-medium">Completed</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {filteredData.length}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#95d3a2" }}
          >
            <p className="text-gray-500 text-sm font-medium">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 mt-1">
              {/* {pendingPayments} */}0
            </p>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="space-y-4">
            {/* Search */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MdSearch className="absolute left-3 top-3 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Search by name, email, or transaction ID..."
                  className="w-full border-2 border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-[#359fac] transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={(e) => (e.target.style.borderColor = "#359fac")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>
              <button
                onClick={fetchData}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold transition-all hover:shadow-lg"
                style={{ backgroundColor: "#359fac" }}
                title="Refresh data"
              >
                <MdRefresh /> Refresh
              </button>
              <button
                onClick={downloadCSV}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold transition-all hover:shadow-lg"
                style={{ backgroundColor: "#95d3a2" }}
                title="Export to CSV"
              >
                <MdDownload /> Export
              </button>
            </div>

            {/* Additional Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus transition-colors"
                  onFocus={(e) => (e.target.style.borderColor = "#359fac")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                >
                  <option value="all">All Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#359fac] transition-colors"
                  onFocus={(e) => (e.target.style.borderColor = "#359fac")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#359fac] transition-colors"
                  onFocus={(e) => (e.target.style.borderColor = "#359fac")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>
            </div>

            {/* Reset Filters */}
            {(searchQuery ||
              filterStatus !== "all" ||
              startDate ||
              endDate) && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilterStatus("all");
                  setStartDate("");
                  setEndDate("");
                }}
                className="text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                style={{ color: "#359fac", backgroundColor: "#359fac20" }}
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Data Display */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {filteredData.length > 0 ? (
            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={filteredData}
                columns={columns}
                checkboxSelection
                getRowId={(row) => row._id}
                initialState={{
                  pagination: {
                    paginationModel: { page: 0, pageSize: 5 },
                  },
                }}
                pageSizeOptions={[5, 10, 20]}
                sx={{
                  "& .MuiDataGrid-root": {
                    border: "none",
                  },
                  "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #e5e7eb",
                  },
                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#359fac",
                    color: "white",
                    fontWeight: "bold",
                  },
                  "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: "bold",
                  },
                  "& .Mui-selected": {
                    backgroundColor: "#95d3a240 !important",
                  },
                  "& .MuiCheckbox-root": {
                    color: "#359fac !important",
                  },
                }}
              />
            </div>
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500 text-lg">
                No payments found matching your filters
              </p>
            </div>
          )}
        </div>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteConfirmationOpen}
          onClose={() => setDeleteConfirmationOpen(false)}
        >
          <DialogTitle>Delete Payment</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this payment record? This action
              cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setDeleteConfirmationOpen(false)}
              disabled={deleteLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDelete}
              disabled={deleteLoading}
              style={{ color: "#d32f2f" }}
            >
              {deleteLoading ? "Deleting..." : "Delete"}
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default AllPayments;
