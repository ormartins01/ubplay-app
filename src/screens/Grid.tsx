import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '~/constants/colors';
import { isProgramOnAir, scheduleUrl } from '~/lib/programSchedule';
import { useProgramSchedule } from '~/lib/useProgramSchedule';

const days = [
  { id: 1, short: 'Seg', name: 'Segunda-feira' },
  { id: 2, short: 'Ter', name: 'Terça-feira' },
  { id: 3, short: 'Qua', name: 'Quarta-feira' },
  { id: 4, short: 'Qui', name: 'Quinta-feira' },
  { id: 5, short: 'Sex', name: 'Sexta-feira' },
  { id: 6, short: 'Sáb', name: 'Sábado' },
  { id: 0, short: 'Dom', name: 'Domingo' },
];

export const Grid = () => {
  const { clock, schedule } = useProgramSchedule();
  const [selectedDay, setSelectedDay] = useState<number>();
  const [linkError, setLinkError] = useState(false);
  const day = selectedDay ?? clock.day;
  const programs = schedule[day] ?? [];

  async function openLink(url: string) {
    setLinkError(false);
    try {
      await Linking.openURL(url);
    } catch {
      setLinkError(true);
    }
  }

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        Grade de programação
      </Text>
      <Text style={styles.subtitle}>Horário de Brasília</Text>

      <View style={styles.days}>
        {days.map(({ id, short, name }) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={name}
            accessibilityState={{ selected: day === id }}
            onPress={() => setSelectedDay(id)}
            style={[styles.day, day === id && styles.selectedDay]}>
            <Text style={[styles.dayText, day === id && styles.selectedDayText]}>{short}</Text>
          </Pressable>
        ))}
      </View>

      <Text accessibilityRole="header" style={styles.dayHeading}>
        {days.find((item) => item.id === day)?.name}
      </Text>

      <View style={styles.list}>
        {programs.map((program) => {
          const onAir = day === clock.day && isProgramOnAir(program, clock.time);

          return (
            <Pressable
              key={`${program.start}-${program.url}`}
              accessibilityRole="link"
              onPress={() => void openLink(program.url)}
              style={[styles.card, onAir && styles.onAirCard]}>
              <View style={styles.art}>
                <MaterialCommunityIcons name="television" size={24} color={Colors.textMuted} />
                {program.image && <Image source={{ uri: program.image }} style={styles.image} />}
              </View>
              <View style={styles.info}>
                <Text style={styles.time}>
                  {program.start} – {program.end}
                </Text>
                <Text style={styles.program}>{program.title}</Text>
                {(onAir || program.rerun) && (
                  <View style={styles.tags}>
                    {onAir && <Text style={[styles.tag, styles.onAirTag]}>No ar</Text>}
                    {program.rerun && <Text style={styles.tag}>Reprise</Text>}
                  </View>
                )}
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.textMuted} />
            </Pressable>
          );
        })}
        {programs.length === 0 && (
          <Text style={styles.subtitle}>Sem programação para este dia.</Text>
        )}
      </View>

      <Pressable
        accessibilityRole="link"
        onPress={() => void openLink(scheduleUrl)}
        style={styles.source}>
        <Text style={styles.sourceText}>Consultar grade no site da UB Play</Text>
        <MaterialCommunityIcons name="open-in-new" size={16} color={Colors.brandBlue} />
      </Pressable>
      {linkError && (
        <Text accessibilityRole="alert" style={styles.subtitle}>
          Não foi possível abrir o link.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, paddingBottom: 32 },
  title: { color: Colors.brandBlue, fontSize: 26, fontWeight: 'bold' },
  subtitle: { color: Colors.textMuted, fontSize: 14, marginTop: 4 },
  days: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 20 },
  day: {
    flexGrow: 1,
    flexBasis: 38,
    minHeight: 44,
    paddingHorizontal: 3,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Colors.surfaceMuted,
  },
  selectedDay: { backgroundColor: Colors.brandBlue },
  dayText: { color: Colors.text, fontSize: 13, fontWeight: '600' },
  selectedDayText: { color: Colors.surface },
  dayHeading: { color: Colors.text, fontSize: 18, fontWeight: 'bold', marginVertical: 16 },
  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  onAirCard: { borderColor: Colors.liveBorder },
  art: {
    width: 80,
    aspectRatio: 16 / 9,
    borderRadius: 6,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  image: { position: 'absolute', width: '100%', height: '100%' },
  info: { flex: 1, gap: 4 },
  time: { color: Colors.textMuted, fontSize: 13, fontVariant: ['tabular-nums'] },
  program: { color: Colors.text, fontSize: 16, fontWeight: 'bold' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: {
    color: Colors.text,
    backgroundColor: Colors.surfaceMuted,
    fontSize: 12,
    fontWeight: '600',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  onAirTag: { color: Colors.liveText, backgroundColor: Colors.liveSurface },
  source: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    marginTop: 8,
  },
  sourceText: { color: Colors.brandBlue, fontSize: 14, fontWeight: '600' },
});
