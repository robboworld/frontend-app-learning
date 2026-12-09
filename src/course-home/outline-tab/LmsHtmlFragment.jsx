// Modifications Copyright (C) 2026 Robbo. See NOTICE at repository root.
import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import { getConfig } from '@edx/frontend-platform';

const LmsHtmlFragment = ({
  className,
  html,
  title,
  ...rest
}) => {
  const direction = document.documentElement?.getAttribute('dir') || 'ltr';
  const config = getConfig();
  // The stylesheet is served next to this MFE's own bundle (origin + PUBLIC_PATH). The runtime
  // BASE_URL from MFE_CONFIG is the bare MFE host without "/learning", so it pointed at a 404.
  const learningStaticBase = (() => {
    const publicPath = (config.PUBLIC_PATH || '/learning').replace(/\/$/, '');
    return `${window.location.origin}${publicPath.startsWith('/') ? publicPath : `/${publicPath}`}`;
  })();
  const wholePage = `
    <html dir="${direction}">
      <head>
        <base href="${config.LMS_BASE_URL}" target="_parent">
        <link rel="stylesheet" href="/static/${config.LEGACY_THEME_NAME ? `${config.LEGACY_THEME_NAME}/` : ''}css/bootstrap/lms-main.css">
        <link rel="stylesheet" type="text/css" href="${learningStaticBase}/static/LmsHtmlFragment.css">
      </head>
      <body class="${className}">${html}</body>
      <script>
        const resizer = new ResizeObserver(() => {
          window.parent.postMessage({type: 'lmshtmlfragment.resize'}, '*');
        });
        resizer.observe(document.body);
      </script>
    </html>
  `;

  const iframe = useRef(null);
  function resetIframeHeight() {
    const frame = iframe?.current;
    const doc = frame?.contentWindow?.document;
    if (doc?.body) {
      // The document is never shorter than the frame (150px by default), so a short message left
      // an empty band. Collapse the frame first and measure the content itself (same task, no paint).
      frame.height = 0;
      frame.height = doc.documentElement.scrollHeight;
    }
  }

  useEffect(() => {
    function receiveMessage(event) {
      const { type } = event.data;
      if (type === 'lmshtmlfragment.resize') {
        resetIframeHeight();
      }
    }
    global.addEventListener('message', receiveMessage);
  }, []);

  return (
    <iframe
      className="w-100 border-0"
      onLoad={resetIframeHeight}
      ref={iframe}
      referrerPolicy="origin"
      scrolling="no"
      srcDoc={wholePage}
      title={title}
      {...rest}
    />
  );
};

LmsHtmlFragment.defaultProps = {
  className: '',
};

LmsHtmlFragment.propTypes = {
  className: PropTypes.string,
  html: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default LmsHtmlFragment;
