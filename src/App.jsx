import "./App.css";

import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Footer from "./components/Footer";

function App() {
  const user = {
    name: "Ron Manaoat",
    course: "BS Information Technology",
    school: "University",
  };

  return (
    <div className="app">
      <Header />

      <UserCard name={user.name} course={user.course} school={user.school} />

      <Footer />
    </div>
  );
}

export default App;
