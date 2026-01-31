/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaUserShield, FaUserAlt } from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import ReactPaginate from "react-paginate";
import { MdDeleteSweep } from "react-icons/md";
import LazyLoader from "../../../Components/LazyLoader/LazyLoader";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";

const itemsPerPage = 8;
interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  user: string;
}

const UserOfTable: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [axiosSecure] = useAxiosSecure();
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const handlePageChange = (selectedPage: any) => {
    setCurrentPage(selectedPage.selected);
  };

  // ✨ NEW: Real-time search as user types
  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredUsers(users);
      setCurrentPage(0);
    } else {
      const filtered = users.filter(
        (user) =>
          user.name.toLowerCase().includes(searchText.toLowerCase()) ||
          user.email.toLowerCase().includes(searchText.toLowerCase()) ||
          user.role.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredUsers(filtered);
      setCurrentPage(0);
    }
  }, [searchText, users]);

  const handleDelete = (_id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/users/user/${_id}`)
          .then((response) => {
            if (response.status === 200) {
              const data = response.data;
              if (data.deletedCount > 0) {
                setUsers(users.filter((user) => user._id !== _id));
                Swal.fire("Deleted!", "User has been deleted.", "success");
              }
            } else {
              throw new Error("Network response was not ok");
            }
          })
          .catch((error) => {
            console.error("Error deleting user:", error);
            Swal.fire("Error!", "Failed to delete user.", "error");
          });
      }
    });
  };

  const handleMakeAdmin = async (user: User) => {
    try {
      const response = await axiosSecure.patch(`/admins/user/admin/${user?._id}`);
      const updatedUser = response.data;

      if (updatedUser.modifiedCount) {
        // Update local state
        setUsers(
          users.map((u) =>
            u._id === user._id ? { ...u, role: "admin" } : u
          )
        );
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${user.name} is an Admin Now!`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error("Error making admin:", error);
      Swal.fire("Error!", "Failed to update user role.", "error");
    }
  };

  const handleMakeUser = async (user: User) => {
    try {
      const response = await axiosSecure.patch(
        `/makeUsers/user/makeUser/${user?._id}`
      );
      const updatedUser = response.data;

      if (updatedUser.modifiedCount) {
        // Update local state
        setUsers(
          users.map((u) => (u._id === user._id ? { ...u, role: "user" } : u))
        );
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${user.name} is a User Now!`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error("Error making user:", error);
      Swal.fire("Error!", "Failed to update user role.", "error");
    }
  };

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/users/user`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setIsLoading(false);
      });
  }, []);

  const offset = currentPage * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(offset, offset + itemsPerPage);
  const startSerialNumber = currentPage * itemsPerPage + 1;

  return (
    <>
      {isLoading ? (
        <LazyLoader></LazyLoader>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8 md:px-8 lg:px-20 md:py-12">
          <SectionTitle titleLetter="User " titleWord="Manage"></SectionTitle>

          {/* ✨ Enhanced Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-10">
            <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Total Users</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{users.length}</p>
                </div>
                <div className="bg-blue-100 p-4 rounded-full">
                  <FaUserAlt className="text-blue-600 text-2xl" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Total Admins</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">
                    {users.filter((u) => u.role === "admin").length}
                  </p>
                </div>
                <div className="bg-purple-100 p-4 rounded-full">
                  <FaUserShield className="text-purple-600 text-2xl" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-emerald-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Search Results</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{filteredUsers.length}</p>
                </div>
                <div className="bg-emerald-100 p-4 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* ✨ Enhanced Main Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* ✨ Enhanced Search Bar */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-8">
              <div className="max-w-2xl mx-auto">
                <label className="text-white text-sm font-medium mb-2 block">
                  Search by name, email, or role
                </label>
                <div className="relative">
                  <input
                    onChange={(e: any) => setSearchText(e.target.value)}
                    value={searchText}
                    type="text"
                    placeholder="Type to search users in real-time..."
                    className="w-full px-6 py-4 pr-14 rounded-xl border-2 border-transparent focus:border-white focus:outline-none text-gray-800 placeholder-gray-400 shadow-lg transition-all"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-emerald-600 p-2 rounded-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>
                {searchText && (
                  <p className="text-emerald-100 text-sm mt-2">
                    Found {filteredUsers.length} user(s)
                  </p>
                )}
              </div>
            </div>

            {/* ✨ Enhanced Table */}
            <div className="p-8">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-16">
                  <svg
                    className="mx-auto h-24 w-24 text-gray-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="mt-4 text-xl font-medium text-gray-700">No users found</h3>
                  <p className="mt-2 text-gray-500">
                    Try adjusting your search to find what you're looking for.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="table w-full">
                    <thead className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
                      <tr>
                        <th className="py-4 px-6 text-left font-semibold">#</th>
                        <th className="py-4 px-6 text-left font-semibold">Name</th>
                        <th className="py-4 px-6 text-left font-semibold">Email</th>
                        <th className="py-4 px-6 text-left font-semibold">Role</th>
                        <th className="py-4 px-6 text-center font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedUsers.map((user, index) => (
                        <tr
                          key={user?._id}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 px-6 font-medium text-gray-700">
                            {startSerialNumber + index}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="avatar placeholder">
                                <div className="bg-emerald-100 text-emerald-700 rounded-full w-10 h-10 flex items-center justify-center font-semibold">
                                  {user?.name?.charAt(0).toUpperCase()}
                                </div>
                              </div>
                              <span className="font-medium text-gray-800">
                                {user?.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600">{user?.email}</td>
                          <td className="py-4 px-6">
                            {user.role === "admin" ? (
                              <span
                                onClick={() => handleMakeUser(user)}
                                className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:bg-purple-200 transition-colors"
                              >
                                <FaUserShield className="text-lg" />
                                Admin
                              </span>
                            ) : (
                              <span
                                onClick={() => handleMakeAdmin(user)}
                                className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:bg-cyan-200 transition-colors"
                              >
                                <FaUserAlt className="text-lg" />
                                User
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-center">
                            <button
                              onClick={() => handleDelete(user._id)}
                              className="inline-flex items-center justify-center bg-red-100 text-red-600 p-2.5 rounded-lg hover:bg-red-200 transition-colors"
                              title="Delete User"
                            >
                              <MdDeleteSweep className="text-xl" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* ✨ Enhanced Pagination */}
            {filteredUsers.length > itemsPerPage && (
              <div className="pb-8 px-8">
                <ReactPaginate
                  previousLabel={"← Previous"}
                  nextLabel={"Next →"}
                  breakLabel={"..."}
                  breakClassName={"break-me"}
                  pageCount={Math.ceil(filteredUsers.length / itemsPerPage)}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={5}
                  onPageChange={handlePageChange}
                  forcePage={currentPage}
                  containerClassName={"flex justify-center items-center gap-2 flex-wrap"}
                  activeClassName={"bg-emerald-600 text-white shadow-lg scale-110"}
                  pageClassName={
                    "px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all cursor-pointer font-medium"
                  }
                  previousClassName={
                    "px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all cursor-pointer font-medium"
                  }
                  nextClassName={
                    "px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all cursor-pointer font-medium"
                  }
                  disabledClassName={"opacity-50 cursor-not-allowed"}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default UserOfTable;