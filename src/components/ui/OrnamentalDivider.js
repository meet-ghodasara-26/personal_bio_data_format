import React from 'react';

const OrnamentalDivider = ({ symbol = '✦' }) => (
  <div className="ornamental-divider my-2 px-4 text-sm select-none" aria-hidden="true">
    <span>{symbol}</span>
  </div>
);

export default OrnamentalDivider;
