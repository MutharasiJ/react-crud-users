import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import * as api from "../api/userApi";
import type { User } from "../models/User";
import "react-toastify/dist/ReactToastify.css";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const usersPerPage = 5;

  // Load users from API
  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await api.getUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error("Load users error:", err);
      toast.error("Failed to load users", { theme: "colored" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Save / Update User
  const handleSaveUser = async (user: User) => {
    const duplicate = users.some(
      (u) =>
        (u.email === user.email || u.phone === user.phone) &&
        u.id !== user.id
    );

    if (duplicate) {
      toast.warning("User with same Email or Phone already exists", {
        theme: "colored",
      });
      return;
    }

    setLoading(true);
    try {
      if (user.id) {
        await api.updateUser(user.id, user);
        toast.info("User updated", { theme: "colored" });
      } else {
        await api.createUser(user);
        toast.success("User added", { theme: "colored" });
      }
      setEditUser(null);
      loadUsers();
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Save failed", { theme: "colored" });
    } finally {
      setLoading(false);
    }
  };

  // Delete User
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmDelete) return;

    try {
      await api.deleteUser(id);
      toast.error("User deleted", { theme: "colored" });
      loadUsers();
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Delete failed", { theme: "colored" });
    }
  };

  // Filter users by search (safe access)
  const filteredUsers = users.filter((u) => {
    const fullName = `${u.firstName || ""} ${u.lastName || ""}`;
    return fullName.toLowerCase().includes(search.toLowerCase());
  });

  // Pagination
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="container-fluid px-4 py-5">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Form */}
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-md-10 col-lg-8">
          <UserForm
            onSubmit={handleSaveUser}
            defaultValues={editUser}
            cancelEdit={() => setEditUser(null)}
            loading={loading}
          />
        </div>
      </div>

      {/* Search */}
      <div className="row justify-content-center mb-4 mt-4">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="input-group shadow-sm p-2 rounded bg-white">
            <span className="input-group-text bg-white border-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-0"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          {loading ? (
            <p className="text-center py-5">Loading users...</p>
          ) : (
            <UserList
              users={currentUsers}
              onEdit={(user) => setEditUser(user)}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="row justify-content-center mt-3">
          <div className="col-12 col-md-10 col-lg-8 text-center">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`btn btn-sm mx-1 ${
                  currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
