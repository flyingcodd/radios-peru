import { Pause, Play } from 'lucide-react-native';
import { IconButton } from '../../../../shared/ui';

type Props = {
  isPlaying: boolean;
  onToggle: () => void;
  size?: number;
};

export function PlayPauseButton({ isPlaying, onToggle, size = 48 }: Props) {
  return (
    <IconButton
      variant="primary"
      size={size}
      accessibilityLabel={isPlaying ? 'Pausar' : 'Reproducir'}
      onPress={onToggle}
      icon={isPlaying ? Pause : Play}
    />
  );
}
