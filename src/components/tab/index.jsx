import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { paths } from '../../dictionary';
import CloseIcon from '@mui/icons-material/Close';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';

import { isMobile } from 'react-device-detect';

const writeTab = ({ key, label, active = false }) => <div className={active ? 'tab' : 'tab shadow'} key={key}>
  <Link className="link" to={'/' + key}>
    <PriorityHighIcon className="exclamation" fontSize="small"/>
    <button className="tabBttn">
      {label}
    </button>
  </Link>
  <Link className={active ? 'linkX' : 'linkX dis'} to={'/'} >
    <CloseIcon className={active ? 'xBttn' : 'xBttn shadow'} fontSize={isMobile ? 'large' : 'small'}></CloseIcon>
  </Link>
</div>;

const e = 0.2;
const tabBar = (tabs, isRoL, isSB) =>
  <div className="tabBar" id="tB">
    {tabs.map(tab => writeTab(tab))}
    {isSB && isRoL < 1 - e ? <MoreHorizIcon fontSize={isMobile ? 'large' : 'small'} className={isMobile ? 'rightOF large' : 'rightOF'}/> : null}
    {isSB && isRoL > e ? <MoreHorizIcon fontSize={isMobile ? 'large' : 'small'} className={isMobile ? 'leftOF large' : 'leftOF'}/> : null}
  </div>;

const path = ({ dir, label }, isSB) => <div className={ !isSB ? 'path' : 'path moved'}>
  <div className="path_text">{'rogerbras.co >'}</div>
  <div className="path_text">{dir + ' >'}</div>
  <div className="path_text">{label}</div>
</div>;

const TabComponent = () => {

  const location = useLocation().pathname.replace('/', '');
  const tabIndex = Object.keys(paths);
  const tabInfo = Object.keys(paths).map(key => ({ ...paths[key], 'active': location === key }));

  // isSB: tab bar overflows horizontally; isRoL: scroll position ratio (0 = left, 1 = right)
  const [isSB, setSB] = useState(true);
  const [isRoL, setRoL] = useState(0);
  const initialLocation = useRef(location);

  useEffect(() => {

    const element = document.getElementById('tB');

    const measure = () => {

      const overflow = element.scrollWidth - element.clientWidth;
      setSB(overflow > 0);
      setRoL(overflow > 0 ? element.scrollLeft / overflow : 0);

    };

    // Landing directly on the last tab: scroll the tab bar so it is visible
    const tabKeys = Object.keys(paths);
    if (initialLocation.current === tabKeys[tabKeys.length - 1]) {

      element.scrollLeft = Math.round(element.scrollWidth - element.clientWidth);

    }

    measure();
    window.addEventListener('resize', measure);
    element.addEventListener('scroll', measure);

    return () => {

      window.removeEventListener('resize', measure);
      element.removeEventListener('scroll', measure);

    };

  }, []);

  return (
    <div className="tabComponent">
      {tabBar(tabInfo, isRoL, isSB)}
      {!tabIndex.includes(location) ? null : path(tabInfo[tabIndex.indexOf(location)], isSB)}
    </div>
  );

};

export default TabComponent;
