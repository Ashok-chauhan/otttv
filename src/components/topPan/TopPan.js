import React, {
  useEffect,
  useState,
  useRef,
  useEffect as ReactUseEffect,
} from "react";
import { Container, Image } from "react-bootstrap";
import HlsPlayer from "../hlsplayer/HlsPlayer";

// export const TopPan = (props) => {

export const TopPan = ({ video, category }) => {
  console.log("loging video ", video);
  const show = video ?? category?.videos?.[0]; // 👈 fallback to category video
  if (!show) return null;

  //#const [videos, setVideos] = useState([]);
  // const [selectedVideo, setSelectedVideo] = useState(''); // default first
  // const [overlayOpen, setOverlayOpen] = useState(false);
  /*
  useEffect(() => {
    fetch(`https://dispatch.whizti.com/api/category/${category.id}`)
      .then((response) => response.json())
      .then((json) => {
        setVideos(json.response.content[0]);
      });
  }, [category.id]);
*/
  return (
    <Container className="mt-5">
      {/* <h1 className="mb-4">🚀 Welcome to React-Bootstrap</h1>
        <Button variant="primary" size="lg">Click Me</Button> */}
      <div className="row">
        <div className="col-md-6">
          {/* <Image src={videos.icon_uri} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> */}
          <Image
            src={show.icon_uri}
            style={{ width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          {show.uri ? (
            <HlsPlayer src={show.uri} autoPlay firstVideo={true} controls />
          ) : (
            <p>Loading video...</p>
          )}
        </div>
      </div>
    </Container>
  );
};
