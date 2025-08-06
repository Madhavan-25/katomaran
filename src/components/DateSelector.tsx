import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

interface DateItem {
  day: string;
  date: string;
  isSelected?: boolean;
}

interface DateSelectorProps {
  dates: DateItem[];
  onDateSelect?: (date: DateItem) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({dates, onDateSelect}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {dates.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onDateSelect?.(item)}
            style={[
              styles.dateItem,
              item.isSelected && styles.selectedDateItem,
            ]}>
            <Text
              style={[
                styles.dayText,
                item.isSelected && styles.selectedDayText,
              ]}>
              {item.day}
            </Text>
            <Text
              style={[
                styles.dateText,
                item.isSelected && styles.selectedDateText,
              ]}>
              {item.date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  dateItem: {
    width: 40,
    height: 70,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: 'transparent',
  },
  selectedDateItem: {
    backgroundColor: colors.white,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  dayText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  selectedDayText: {
    color: colors.textPrimary,
  },
  dateText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  selectedDateText: {
    color: colors.textPrimary,
  },
});

export default DateSelector;
