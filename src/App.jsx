const App = () => {
  const userName = "Alice";

  const greetUser = (name) => `Hello, ${name}!`;

  const userInfo = { age: 25, location: "New York" };

  const titleStyle = {
    color: "blue",
    fontSize: "24px",
    textAlign: "center",
    margin: "20px 0",
  };

  return (
    <div>
      <img src="images/landscape.png" alt="Nature" width={300} />
      <p>Your name is: {userName}</p>
      <p>Greeting: {greetUser(userName)}</p>
      <p>
        Age: {userInfo.age}, Location: {userInfo.location}
      </p>
      <h1 style={titleStyle}>Welcome to React!</h1>
    </div>
  );
};

export default App;
