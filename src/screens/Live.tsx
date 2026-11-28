import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { videoSource } from '~/components/NewVideoPlayer';
import { Colors } from '~/constants/colors';
import { getLivePrograms, type Program } from '~/lib/programSchedule';
import { useProgramSchedule } from '~/lib/useProgramSchedule';

const weekdays = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
];

function LiveVideo() {
  const player = useVideoPlayer(videoSource, (instance) => {
    instance.muted = false;
    if (Platform.OS !== 'web') instance.play();
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });

  return (
    <>
      <VideoView player={player} nativeControls style={styles.video} />
      {status === 'error' && (
        <Text accessibilityRole="alert" style={styles.details}>
          Não foi possível reproduzir a transmissão.
        </Text>
      )}
    </>
  );
}

function ProgramCard({
  label,
  program,
  weekday,
  onAir = false,
}: {
  label: string;
  program?: Program;
  weekday?: string;
  onAir?: boolean;
}) {
  return (
    <View style={[styles.card, onAir && styles.onAirCard]}>
      <Text accessibilityRole="header" style={[styles.label, onAir && styles.onAirLabel]}>
        {label}
      </Text>
      {program ? (
        <>
          <Text style={styles.program}>{program.title}</Text>
          <Text style={styles.details}>
            {weekday && `${weekday}, `}
            {program.start} – {program.end}
          </Text>
        </>
      ) : (
        <Text style={styles.details}>Horário indisponível na grade.</Text>
      )}
    </View>
  );
}

export const Live = () => {
  const { clock, schedule } = useProgramSchedule();
  const { current, next, nextDay } = getLivePrograms(schedule, clock.day, clock.time);

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        Ao vivo
      </Text>
      <LiveVideo />
      <ProgramCard label="No ar agora" program={current} onAir={Boolean(current)} />
      <ProgramCard
        label="Próximo programa"
        program={next}
        weekday={nextDay !== clock.day ? weekdays[nextDay] : undefined}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  title: { color: Colors.brandBlue, fontSize: 26, fontWeight: 'bold' },
  video: { width: '100%', aspectRatio: 16 / 9, backgroundColor: Colors.mediaBackground },
  card: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    padding: 14,
    borderRadius: 12,
    gap: 4,
  },
  onAirCard: { backgroundColor: Colors.liveSurface, borderColor: Colors.liveBorder },
  label: { color: Colors.brandBlue, fontSize: 14, fontWeight: 'bold' },
  onAirLabel: { color: Colors.liveText },
  program: { color: Colors.text, fontSize: 18, fontWeight: 'bold' },
  details: { color: Colors.textMuted, fontSize: 14 },
});
