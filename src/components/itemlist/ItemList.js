import "../itemlist/itemlist.css";
import React, {
  useEffect,
  useState,
  useRef,
  useEffect as ReactUseEffect,
} from "react";
import { Container, Image } from "react-bootstrap";
import HlsPlayer from "../hlsplayer/HlsPlayer";
//import { useNavigate } from "react-router-dom";

export const ItemList = ({ catid, onHover }) => {
  //  const navigate = useNavigate();
  console.log("onHover is", onHover);
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(""); // default first
  const [overlayOpen, setOverlayOpen] = useState(false);
  useEffect(() => {
    fetch(`https://dispatch.whizti.com/api/category/${catid}`)
      .then((response) => response.json())
      .then((json) => {
        setVideos(json);
      });
  }, [catid]);

  const videoList = videos?.response?.content;

  // Lock page scroll when overlay is open (nice UX)
  ReactUseEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [overlayOpen]);

  const openPlayer = (video) => {
    setSelectedVideo(video);
    setOverlayOpen(true);
  };

  const closePlayer = () => {
    setOverlayOpen(false);
    setSelectedVideo(null);
  };

  // const openPlayer = (videoUrl) => {
  //     navigate(`/player?src=${encodeURIComponent(videoUrl)}`);
  //   };

  const containerRef = useRef(null);

  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  // Optional: request real browser fullscreen when overlay opens
  const playerContainerRef = useRef(null);
  useEffect(() => {
    if (overlayOpen && playerContainerRef.current) {
      // Comment out if you don't want auto-fullscreen prompt:
      // playerContainerRef.current.requestFullscreen?.().catch(() => {});
    }
  }, [overlayOpen]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closePlayer();
    if (overlayOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlayOpen]);

  return (
    <div className="video-wrapper">
      {/* Left Arrow */}
      <button className="scroll-btn left" onClick={scrollLeft}>
        ◀
      </button>
      {/* <Container className="flex-container flex-nowrap" ref={containerRef}>
        {videoList?.length ? (
          videoList.map((video) => (
            <div key={video.id}>
              <div className="list" onClick={() => openPlayer(video.uri)}>
                <div className="thumbnail-wrapper">
                  <Image src={video.icon_uri} className="thumbnail" />
                  <div className="play-button"></div>
                </div>
                <div>
                  <h6 className="truncated-text">{video.title} </h6>{" "}
                </div>
              </div>
            </div>
          ))
        ) : (
          <span>No videoList found</span>
        )}
      </Container> */}

      <Container className="flex-container flex-nowrap" ref={containerRef}>
        {videoList?.length ? (
          videoList.map((video) => (
            <div key={video.id}>
              <div
                className="list"
                onClick={() => onHover?.(video)}
                // onMouseLeave={() => onHover?.(null)}
                //onClick={() => openPlayer(video.uri)}
              >
                <div className="thumbnail-wrapper">
                  <Image src={video.icon_uri} className="thumbnail" />
                  <div className="play-button"></div>
                </div>
                <div>
                  <h6 className="truncated-text">{video.title}</h6>
                </div>
              </div>
            </div>
          ))
        ) : (
          <span>No videoList found</span>
        )}
      </Container>

      {/* Right Arrow */}
      <button className="scroll-btn right" onClick={scrollRight}>
        ▶
      </button>
      {/* Fullscreen overlay */}
      {overlayOpen && selectedVideo && (
        <div className="player-overlay" role="dialog" aria-modal="true">
          <div className="player-backdrop" onClick={closePlayer} />
          <div className="player-content" ref={playerContainerRef}>
            <button
              className="player-close"
              onClick={closePlayer}
              aria-label="Close player"
            >
              ✕
            </button>

            {/* The HLS player fills the screen area */}

            {selectedVideo ? (
              <HlsPlayer src={selectedVideo} autoPlay controls />
            ) : (
              <p>No video selected</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
