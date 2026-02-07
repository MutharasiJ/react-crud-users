import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import * as api from "../api/userApi";
import type { User } from "../models/User";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [editUser, setEditUser] = useState<User | null>(null);

  const loadUsers = async () => {
    const res = await api.getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSaveUser = async (user: User) => {
    try {
      if (user.id) {
        await api.updateUser(user.id, user);
        toast.success("User updated");
      } else {
        await api.createUser(user);
        toast.success("User added");
      }
      setEditUser(null);
      loadUsers();
    } catch (err) {
      // show error and log details for debugging
      toast.error("Save failed");
      // eslint-disable-next-line no-console
      console.error("Save user failed", err);
    }
  };

  return (
    <div className="container mt-4">
      <ToastContainer />

      <UserForm
        onSubmit={handleSaveUser}
        defaultValues={editUser}
        cancelEdit={() => setEditUser(null)}
      />

      <UserList
        users={users}
        onEdit={(user) => setEditUser(user)}
        onDelete={async (id) => {
          await api.deleteUser(id);
          toast.success("User deleted");
          loadUsers();
        }}
      />
    </div>
  );
}
