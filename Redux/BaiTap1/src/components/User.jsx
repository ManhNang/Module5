import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsersRequest, deleteUserRequest } from "../redux/action";

function User() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users);

  const handleGetUsers = () => {
    dispatch(fetchUsersRequest());
  };

  const handleDeleteUser = (id) => {
    dispatch(deleteUserRequest(id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>User list</h1>
      <button onClick={handleGetUsers} style={{ marginBottom: "16px" }}>
        Get users
      </button>

      {users.length > 0 && (
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Website</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.website}</td>
                <td>
                  <button onClick={() => handleDeleteUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default User;