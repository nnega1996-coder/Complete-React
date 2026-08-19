import Navbar from './Navbar';
import Home from './Home';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Create from './Create';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';
import Contact from './Contact';
import Gate from './Gate';
import Dig from './Create';
import Servic from './servic';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/Dig" component={Dig} />
            <Route path="/Servic" component={Servic} />
            <Route path="/create" component={Create} />
            <Route path="/Gate" component={Gate} />
            <Route path="/servic" component={Servic} />
            <Route path="/contact" component={Contact} />
            <Route path="/blogs/:id" component={BlogDetails} />
            <Route path="*" component={NotFound} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}

export default App;
