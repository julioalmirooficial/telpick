import React, { useRef, useEffect } from 'react';
import Telpick from './src/telpick.js';
import './src/telpick.css';

export function TelpickReact({ code, onChange, styleOverrides, baseFlagUrl = '', include = null }) {
  const ref = useRef();
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const styleKey = JSON.stringify(styleOverrides);
  const includeKey = JSON.stringify(include);
  useEffect(() => {
    if (!ref.current) return;
    const telpickInstance = new Telpick({
      code,
      onChange: (country) => onChangeRef.current?.(country),
      styleOverrides,
      baseFlagUrl,
      include
    });
    telpickInstance.init(ref.current);
    return () => telpickInstance.destroy();
  }, [code, styleKey, baseFlagUrl, includeKey]);
  return <div ref={ref}></div>;
}
