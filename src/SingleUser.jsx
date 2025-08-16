const SingleUser = ({ user }) => {
  //   console.log(user);
  const { name, username, email, address, website } = user;
  const { suite, street, city, zipcode } = address;
  return (
    <div
      style={{
        borderRadius: "10px",
        padding: "10px",
        backgroundColor: "green",
        color: "white",
      }}
    >
      <h3>Name: {name}</h3>
      <p>Username: {username}</p>
      <p>Email: {email}</p>
      <p>Website: {website}</p>

      <p>
        Address: {suite}, {street}, {city}, {zipcode}{" "}
      </p>
    </div>
  );
};

export default SingleUser;
