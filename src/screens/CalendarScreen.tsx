import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../components/Header';
import DateSelector from '../components/DateSelector';
import FilterTabs from '../components/FilterTabs';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

const CalendarScreen = ({navigation}: any) => {
  const [selectedDate, setSelectedDate] = useState('21');
  const [selectedView, setSelectedView] = useState('week');

  const dates = [
    {day: 'SU', date: '20'},
    {day: 'MO', date: '21', isSelected: true},
    {day: 'TU', date: '22'},
    {day: 'WE', date: '23'},
    {day: 'TH', date: '24'},
    {day: 'FR', date: '25'},
    {day: 'SA', date: '26'},
    {day: 'SU', date: '27'},
  ];

  const viewTabs = [
    {id: 'day', label: 'Day'},
    {id: 'week', label: 'Week'},
    {id: 'month', label: 'Month'},
    {id: 'year', label: 'Year'},
  ];

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const events = [
    {
      id: '1',
      title: 'Pay Bill - ACT...',
      time: '09:00 AM',
      position: 28,
    },
    {
      id: '2',
      title: 'Sugar Tablet',
      time: '10:30 AM',
      position: 142,
    },
    {
      id: '3',
      title: 'Tea Break',
      time: '14:30 AM',
      position: 262,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <Header title="View Calendar" />
        
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Your Task</Text>
          
          <DateSelector
            dates={dates}
            onDateSelect={(date) => setSelectedDate(date.date)}
          />
          
          <FilterTabs
            tabs={viewTabs}
            selectedTab={selectedView}
            onTabSelect={setSelectedView}
          />
          
          <ScrollView style={styles.timelineContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.timeline}>
              {timeSlots.map((time, index) => (
                <View key={time} style={styles.timeSlot}>
                  <Text style={styles.timeText}>{time}</Text>
                  <View style={styles.timeLine} />
                </View>
              ))}
              
              {events.map((event) => (
                <View
                  key={event.id}
                  style={[styles.eventCard, {top: event.position}]}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={styles.eventTime}>
                    <Icon name="access-time" size={16} color={colors.textSecondary} />
                    <Text style={styles.eventTimeText}>{event.time}</Text>
                    <Icon name="attach-file" size={16} color={colors.textSecondary} />
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  timelineContainer: {
    flex: 1,
    marginBottom: 100,
  },
  timeline: {
    position: 'relative',
    paddingBottom: 50,
  },
  timeSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 61,
    marginBottom: 0,
  },
  timeText: {
    ...typography.body2,
    color: colors.textSecondary,
    width: 45,
  },
  timeLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 16,
  },
  eventCard: {
    position: 'absolute',
    left: 61,
    right: 0,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
    height: 81,
  },
  eventTitle: {
    ...typography.h5,
    color: colors.textPrimary,
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 17,
  },
  eventTime: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventTimeText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: 4,
    flex: 1,
  },
});

export default CalendarScreen;
