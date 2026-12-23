
import React from "react";
import MacWindow from "./MacWindow";
import "./music.scss"

const Music = ({windowName,  setWindowsState}) => {
  return (
    <MacWindow windowName = {windowName}  setWindowsState = {setWindowsState}width="20vw">
      <div className="music-window">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/album/1WwkojG9sjMSrFVz4D51W0?utm_source=generator&si=c72bf79acfb34561"
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </MacWindow>
  );
};

export default Music;
