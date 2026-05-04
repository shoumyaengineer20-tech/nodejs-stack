import React from "react";

const UserList = () => {
  const users = [
    { id: 1, name: "Shyam" },
    { id: 2, name: "Rohit" },
    { id: 3, name: "Murali" },
    { id: 4, name: "Chimpu" },
  ];

  return (
    <div>
      <h2>User List</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;