import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

interface FilterTab {
  id: string;
  label: string;
  color?: string;
  textColor?: string;
}

interface FilterTabsProps {
  tabs: FilterTab[];
  selectedTab?: string;
  onTabSelect?: (tabId: string) => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({
  tabs,
  selectedTab,
  onTabSelect,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onTabSelect?.(tab.id)}
            style={[
              styles.tab,
              {backgroundColor: tab.color || colors.background},
              selectedTab === tab.id && styles.selectedTab,
            ]}>
            <Text
              style={[
                styles.tabText,
                {color: tab.textColor || colors.textSecondary},
                selectedTab === tab.id && styles.selectedTabText,
              ]}>
              {tab.label}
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
  tab: {
    paddingHorizontal: 24,
    paddingVertical: 9,
    borderRadius: 10,
    marginRight: 12,
    minWidth: 76,
    alignItems: 'center',
  },
  selectedTab: {
    backgroundColor: colors.secondary,
  },
  tabText: {
    ...typography.button,
    fontSize: 17,
    lineHeight: 21,
  },
  selectedTabText: {
    color: colors.white,
  },
});

export default FilterTabs;
