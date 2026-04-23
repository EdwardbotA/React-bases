// Pure Component
const Greeting = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

//Impure Component
let count = 0;
const ImpureGreeting = ({ name }) => {
  console.log("rendering ImpureGreeting");
  count++;
  console.log("counter value:", count);

  return (
    <h1>
      Hello, {name}! Count: {count}
    </h1>
  );
};

const App = () => (
  <>
    <Greeting name="John" />
    <Greeting name="John" />
    <Greeting name="John" />

    <ImpureGreeting name="Doe" />
    <ImpureGreeting name="Doe" />
    <ImpureGreeting name="Doe" />
  </>
);

export default App;
