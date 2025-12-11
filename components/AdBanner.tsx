import React, { useEffect, useRef } from 'react';

const AdBanner: React.FC = () => {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bannerRef.current) return;

    // Clear previous content to prevent duplicates
    bannerRef.current.innerHTML = '';

    // Create an iframe to isolate the ad script execution
    const iframe = document.createElement('iframe');
    iframe.style.width = '320px';
    iframe.style.height = '50px';
    iframe.style.border = 'none';
    iframe.style.overflow = 'hidden';
    iframe.scrolling = 'no'; // Prevent scrollbars
    
    bannerRef.current.appendChild(iframe);

    // Write the ad script into the iframe's document
    // This allows document.write to work correctly inside the iframe without affecting the main page
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <html>
          <body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;">
            <script type="text/javascript">
              atOptions = {
                'key' : '5aab970bc781be256d854d1bb5508ebd',
                'format' : 'iframe',
                'height' : 50,
                'width' : 320,
                'params' : {}
              };
            </script>
            <script type="text/javascript" src="//www.highperformanceformat.com/5aab970bc781be256d854d1bb5508ebd/invoke.js"></script>
          </body>
        </html>
      `);
      doc.close();
    }
  }, []);

  return (
    <div className="w-full flex justify-center py-4 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
      <div ref={bannerRef} className="w-[320px] h-[50px] bg-slate-50 dark:bg-slate-700 rounded overflow-hidden shadow-sm" />
    </div>
  );
};

export default AdBanner;