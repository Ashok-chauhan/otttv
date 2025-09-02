import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

function HlsPlayer({ src, autoPlay = false, controls = true, firstVideo=false }) {
  const videoRef = useRef(null);

  useEffect(() => {
    let hls;

    if (videoRef.current) {
      if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
        // ✅ Safari (built-in HLS support)
        videoRef.current.src = src;
      } else if (Hls.isSupported()) {
        // ✅ Other browsers (use hls.js)
        hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(videoRef.current);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (autoPlay) {
            videoRef.current.play().catch(err => console.log("Autoplay blocked:", err));
          }
        });
      } else {
        console.error("This browser does not support HLS.");
      }
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src, autoPlay]);

  return (
       <video
      ref={videoRef}
      controls={controls}
      autoPlay={autoPlay}
      muted={firstVideo}
      style={{ width: "100%", maxHeight: "500px", background: "black" }}
    />
  );
}

export default HlsPlayer;
