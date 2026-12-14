import { BrowserRouter } from 'react-router';
import { isMobile } from 'react-device-detect';
import Window from './components/window';
import StarField from './components/starField';
import { dict } from './dictionary';

const App = () => (
  <BrowserRouter>
    <Window dict={dict} isMobile={isMobile} />
    {isMobile ? null : <StarField />}
  </BrowserRouter>
);

export default App;
