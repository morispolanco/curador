import React, { useEffect, useRef } from 'react';

const TopBanner = () => {
  const adRef = useRef(null);

  useEffect(() => {
    // Prevent double loading
    if (adRef.current && adRef.current.innerHTML.trim() === '') {
      const ins = document.createElement('ins');
      ins.className = 'p5e0143515c';
      ins.style.display = 'block';
      ins.style.width = '728px';
      ins.style.height = '90px';
      ins.setAttribute('data-width', '728');
      ins.setAttribute('data-height', '90');
      ins.setAttribute('data-domain', '//data527.click');
      ins.setAttribute('data-affquery', '/bf8d1785e8103a9813c3/5e0143515c/?placementName=default');

      const script = document.createElement('script');
      script.src = '//data527.click/js/responsive.js';
      script.async = true;

      adRef.current.appendChild(ins);
      adRef.current.appendChild(script);
    }
  }, []);

  return (
    <div className="w-full flex justify-center my-4 overflow-hidden min-h-[90px]">
      <div ref={adRef} className="max-w-full"></div>
    </div>
  );
};

export default TopBanner;
