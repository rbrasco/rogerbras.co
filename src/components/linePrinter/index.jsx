import { isMobile, isFirefox } from 'react-device-detect';

const linkTag = (key, text, title = '') => <a href={key} target='_blank' rel="noopener noreferrer" className="llink" title={title}>{text}</a>; //  

const line = ({ i, key, label, depth = 0, array = false }) => <div className="line" key={i}>
  <div className={depth === 0 ? 'n_line' : 'n_line moved'}>{i}</div>
  {!key && !label ? <div className="cursor"></div>: null}
  <div className={'key_text' + depth}>{key}</div>
  {key === '' ? null : <div className="dots">:</div>}
  {array ? <div className="dash"> - </div> : null}
  {<div className={'label_text' + (isMobile ? ' lt_mobile':'') +(label.length > 7? ' long':'')}>{label.includes('.com/') || label.includes('.edu/')? linkTag('http://'+label, label):label}</div>}
</div>;

const printLinesDepth = (info, key, depth, c) =>
  <div key={key + c.n}>
    {line({ 'i': c.n++, 'key': key, 'label': '', 'depth': depth })}
    {Object.keys(info).map(subkey =>
      line({ 'i': c.n++, 'key': info instanceof Array ? '' : subkey, 'label': info[subkey], 'depth': depth + 1, 'array': info instanceof Array }))}
  </div>;

const printLines = (info, c, depth = 0) => Object.keys(info).map((key) =>
  typeof info[key] === 'string' ?  line({ 'i': c.n++, 'key': key, 'label': info[key], 'depth': depth })
    : <div key={key + c.n}>
      {line({ 'i': c.n++, 'key': key, 'label': '' })}
      {Object.keys(info[key]).map(subkey => typeof info[key][subkey] === 'string'
        ? line({ 'i': c.n++, 'key': info[key] instanceof Array ? '' : subkey, 'label': info[key][subkey], 'depth': depth + 1, 'array': info[key] instanceof Array })
        : printLinesDepth(info[key][subkey], subkey, depth + 1, c))}
    </div>,
);

const LinePrinter = ({ info }) => {

  // Running line-number counter for this render
  const c = { n: 1 };

  return (
    <div className={`page${isMobile ? ' pmobile' : isFirefox? ' pmoz' : ''}`}>
      {printLines(info, c)}
      {line({ 'i': c.n++, 'key': '', 'label': '' })}
    </div>
  );

};

export default LinePrinter;
