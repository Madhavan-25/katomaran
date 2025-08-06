import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Header from '../components/Header';
import DateSelector from '../components/DateSelector';
import FilterTabs from '../components/FilterTabs';
import TaskCard, {Task} from '../components/TaskCard';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

const TasksScreen = ({navigation}: any) => {
  const [selectedDate, setSelectedDate] = useState('21');
  const [selectedFilter, setSelectedFilter] = useState('all');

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

  const filterTabs = [
    {id: 'all', label: 'All', color: colors.secondary, textColor: colors.white},
    {id: 'todo', label: 'To Do', color: colors.task.todo, textColor: colors.task.todoText},
    {id: 'inProgress', label: 'In Progress', color: colors.task.inProgress, textColor: colors.task.inProgressText},
    {id: 'completed', label: 'Co', color: colors.task.completed, textColor: colors.task.completedText},
  ];

  const tasks: Task[] = [
    {
      id: '1',
      title: 'Design Changes',
      description: '2 Days ago',
      date: '2 Days ago',
      status: 'completed',
    },
    {
      id: '2',
      title: 'Meeting Call',
      description: 'Today',
      date: 'Today',
      time: '12.15 PM',
      status: 'inProgress',
    },
    {
      id: '3',
      title: 'Health Checkup',
      description: 'Upcoming',
      date: '24 May 2025',
      status: 'todo',
    },
  ];

  const handleTaskPress = (task: Task) => {
    navigation.navigate('EditTask', {task});
  };

  const handleTaskMenu = (task: Task) => {
    // Handle task menu actions
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <Header title="View Task" />
        
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Your Task</Text>
          
          <DateSelector
            dates={dates}
            onDateSelect={(date) => setSelectedDate(date.date)}
          />
          
          <FilterTabs
            tabs={filterTabs}
            selectedTab={selectedFilter}
            onTabSelect={setSelectedFilter}
          />
          
          <Text style={styles.tasksTitle}>Tasks</Text>
          
          <ScrollView
            style={styles.tasksList}
            showsVerticalScrollIndicator={false}>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onPress={() => handleTaskPress(task)}
                onMenuPress={() => handleTaskMenu(task)}
              />
            ))}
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
  tasksTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: 20,
  },
  tasksList: {
    flex: 1,
    marginBottom: 100,
  },
});

export default TasksScreen;
