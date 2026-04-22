const ColorfulComponent = ({ color = "blue", children }) => (
  <div style={{ color: color }}>
    <p>This component is {color}.</p>
    {children}
  </div>
);

const UserProfile = ({ name, dateOfBirth, company, university }) => (
  <div>
    <h1>Name: {name}</h1>
    <p>Date of Birth: {dateOfBirth}</p>
    <p>Company: {company}</p>
    <p>University: {university}</p>
  </div>
);

const App = () => {
  const color1 = "blue";
  const color2 = "green";

  const userDetails = {
    name: "Mark Zuckerberg",
    dateOfBirth: "1984-05-14",
    company: "Meta (formerly Facebook)",
    university: "Harvard University",
  };

  return (
    <div>
      <ColorfulComponent color={color1}>
        <p>Blue is consider a calming color for the eyes.</p>
      </ColorfulComponent>
      <ColorfulComponent color={color2}>
        <p>Green symbolizes nature, renewal, and energy.</p>
      </ColorfulComponent>

      <UserProfile {...userDetails} />
    </div>
  );
};

export default App;
