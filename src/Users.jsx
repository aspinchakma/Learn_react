import { useEffect, useState } from "react";
import SingleUser from "./SingleUser";

const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
  return (
    <div>
      <h2
        style={{
          fontSize: "30px",
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        Total Users: {users.length}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "30px",
        }}
      >
        {users.map((user) => (
          <SingleUser key={user.id} user={user}></SingleUser>
        ))}
      </div>
    </div>
  );
};

export default Users;
