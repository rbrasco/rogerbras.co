import MinimizeIcon from '@mui/icons-material/Minimize';
import MaximizeIcon from '@mui/icons-material/Maximize';
import CloseIcon from '@mui/icons-material/Close';
import { isMobile } from 'react-device-detect';


const WButtons = () =>  <div className="wBttns">
  <div className="trans"></div>
  <div className="wTitle">Personal Page Project - CODE</div>
  <div className="wIconsWrapper">
    <MinimizeIcon className="wIcons" fontSize={isMobile ? 'large' : 'small'}></MinimizeIcon>
    <MaximizeIcon className="wIcons" fontSize={isMobile ? 'large' : 'small'}></MaximizeIcon>
    <CloseIcon className="wIcons red" fontSize={isMobile ? 'large' : 'small'}></CloseIcon>
  </div>
</div>;

export default WButtons;
