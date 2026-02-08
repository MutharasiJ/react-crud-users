import type { User } from "../models/User";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
}

export default function UserList({ users, onEdit, onDelete }: Props) {
  return (
    <div className="card shadow border-0">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0 fw-bold" style={{ fontSize: "22px" }}>
          Users List
        </h4>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-dark">
            <tr>
              <th className="ps-4">Name</th>
              <th className="text-center">Phone</th>
              <th className="text-center">Email</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-5 text-muted">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => {
                const firstName = user.firstName || "";
                const lastName = user.lastName || "";
                const phone = user.phone || "-";
                const email = (user.email || "-").toLowerCase();

                return (
                  <tr key={user.id}>
                    <td className="fw-semibold ps-4">{`${firstName} ${lastName}`.trim() || "-"}</td>
                    <td className="text-center">{phone}</td>
                    <td className="text-center">{email}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-primary me-2 px-3"
                        onClick={() => onEdit(user)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger px-3"
                        onClick={() => onDelete(user.id!)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
