import Header from "./components/layout/header/Header";
import Footer from "./components/layout/footer/Footer";
import Mainroutes from "./routes/Mainroutes";
import Features from "./components/Features/Features";

const App = () => {
  return (
    <div>
      <Header />
      <Mainroutes />
      <Features />
      <Footer />
    </div>
  );
};

export default App;
