import { Audio, AVPlaybackStatus, InterruptionModeAndroid } from "expo-av";
import { useEffect, useRef, useState } from "react";
import { Modal } from "react-native";

import FullscreenPlayerSkeleton from "./ui/FullScreenPlayerSkeleton";
import FloatingPlayer from "../components/ui/FloatingPlayer";
import FullscreenPlayer from "../components/ui/FullscreenPlayer";
import useAppContext from "../context/AppContext";

const Player = () => {
  const soundRef = useRef<Audio.Sound>();
  const { selectedTrack: track, setSelectedTrack, trackArr } = useAppContext();
  const [showFloatingPlayer, setShowFloatingPlayer] = useState(true);
  const [playbackStatus, setPlaybackStatus] = useState<AVPlaybackStatus>();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const toggleShowFloatingPlayer = () => {
    setShowFloatingPlayer((prev) => !prev);
  };

  const togglePlayPauseSound = async () => {
    if (soundRef.current) {
      if (isPlaying) {
        await soundRef.current.pauseAsync();
      } else {
        await soundRef.current.playAsync();
      }
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleMute = async () => {
    if (soundRef.current) {
      const updated = !isMuted;
      setIsMuted(updated);
      await soundRef.current.setIsMutedAsync(updated);
    }
  };

  const playFromCertainPos = async (x: number) => {
    if (soundRef.current) {
      await soundRef.current.setPositionAsync(x);
    }
  };

  useEffect(() => {
    const createAndPlaySoundObj = async () => {
      if (track) {
        await Audio.setAudioModeAsync({
          staysActiveInBackground: true,
          playsInSilentModeIOS: true,
          interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: true,
        });
        try {
          const { sound } = await Audio.Sound.createAsync(
            {
              uri: track?.url || "",
            },
            {
              shouldPlay: true,
              isMuted: false,
              audioPan: 1.0,
              volume: 1.0,
            },
            (e) => {
              setPlaybackStatus(e);
              if (e.isLoaded && e.didJustFinish && e.isLooping === false) {
                const currentIndex = trackArr.findIndex(
                  (t) => t.id === track?.id,
                );
                const nextTrackIndex = (currentIndex + 1) % trackArr.length;
                setSelectedTrack(trackArr[nextTrackIndex]);
              }
            },
            true,
          );
          soundRef.current = sound;
          await soundRef.current.playAsync();
        } catch (error) {
          console.log("Error in sound obj", error);
        }
      }
    };
    createAndPlaySoundObj();
    return () => {
      if (soundRef.current) soundRef.current.unloadAsync();
    };
  }, [track, trackArr, setSelectedTrack]);

  const isLoaded = playbackStatus && playbackStatus.isLoaded;

  if (track) {
    return (
      <>
        {showFloatingPlayer ? (
          <FloatingPlayer
            name={track.name}
            speaker={track.speaker_name}
            toggle={toggleShowFloatingPlayer}
            isPlaying={isPlaying}
            togglePlayPause={togglePlayPauseSound}
            isLoaded={isLoaded}
          />
        ) : (
          <Modal
            visible={!showFloatingPlayer}
            onRequestClose={toggleShowFloatingPlayer}
            animationType="slide"
          >
            {playbackStatus && playbackStatus.isLoaded ? (
              <FullscreenPlayer
                name={track.name}
                speaker={track.speaker_name}
                toggle={toggleShowFloatingPlayer}
                currentPos={playbackStatus.positionMillis}
                totalDur={playbackStatus.durationMillis}
                togglePlayPause={togglePlayPauseSound}
                toggleMuted={toggleMute}
                isMuted={isMuted}
                isPlaying={isPlaying}
                playFormPos={playFromCertainPos}
              />
            ) : (
              <FullscreenPlayerSkeleton />
            )}
          </Modal>
        )}
      </>
    );
  }
  return null;
};
export default Player;
