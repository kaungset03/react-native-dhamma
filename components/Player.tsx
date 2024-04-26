import { ActivityIndicator, Modal, View } from "react-native";
import { useEffect, useRef, useState } from "react";
import { Audio, AVPlaybackStatus, InterruptionModeAndroid } from "expo-av";
import { PRIMARY_COLOR } from "../constants/constants";
import FloatingPlayer from "../components/ui/FloatingPlayer";
import FullscreenPlayer from "../components/ui/FullscreenPlayer";
import useAppContext from "../context/AppContext";

const Player = () => {
  const soundRef = useRef<Audio.Sound>();
  const { selectedTrack: track } = useAppContext();
  const [showFloatingPlayer, setShowFloatingPlayer] = useState(true);
  const [playbackStatus, setPlaybackStatus] = useState<AVPlaybackStatus>();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const toggleShowFloatingPlayer = () => {
    setShowFloatingPlayer((prev) => !prev);
  };

  const togglePlayPauseSound = async () => {
    if (soundRef.current) {
      isPlaying
        ? await soundRef.current.pauseAsync()
        : await soundRef.current.playAsync();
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
              isLooping: true,
            },
            setPlaybackStatus,
            true
          );
          soundRef.current = sound;
          if (isPlaying) await soundRef.current.playAsync();
        } catch (error) {
          console.log("Error in sound obj", error);
        }
      }
    };
    createAndPlaySoundObj();
    return () => {
      if (soundRef.current) soundRef.current.unloadAsync();
    };
  }, [track?.id]);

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
              <View>
                <ActivityIndicator color={PRIMARY_COLOR} size={25} />
              </View>
            )}
          </Modal>
        )}
      </>
    );
  }
  return null;
};
export default Player;
