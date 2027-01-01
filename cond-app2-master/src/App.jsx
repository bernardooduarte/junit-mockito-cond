import * as React from 'react';
import 'bootswatch/dist/litera/bootstrap.css'
import 'toastr/build/toastr.css';
import Navbar from './components/navbar';
import Rotas from './rotas';

class App extends React.Component {
  render() {
    return (
      <div className='container'>
        <Rotas />
        <Navbar />
      </div>
    );
  }
}

export default App;