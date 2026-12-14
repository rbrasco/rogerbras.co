import { Navigate, Route, Routes } from 'react-router';
import TabComponent from '../tab';
import WButtons from '../wButtons';
import LinePrinter from '../linePrinter';
import Homepage from '../homepage';

const Window = ({ dict, isMobile }) => (
  <div className={isMobile ? 'mobile' : 'window'}>
    <WButtons />
    <TabComponent />
    <Routes>
      {Object.keys(dict).map(key => <Route path={'/' + key} key={key} element={<LinePrinter info={dict[key]} />} />)}
      <Route path="/" element={<Homepage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default Window;
