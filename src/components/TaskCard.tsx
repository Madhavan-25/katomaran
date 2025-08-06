import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

export interface Task {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  status: 'todo' | 'inProgress' | 'completed';
  category?: string;
}

interface TaskCardProps {
  task: Task;
  onPress?: () => void;
  onMenuPress?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({task, onPress, onMenuPress}) => {
  const getStatusColor = () => {
    switch (task.status) {
      case 'todo':
        return colors.task.todo;
      case 'inProgress':
        return colors.task.inProgress;
      case 'completed':
        return colors.task.completed;
      default:
        return colors.task.todo;
    }
  };

  const getStatusTextColor = () => {
    switch (task.status) {
      case 'todo':
        return colors.task.todoText;
      case 'inProgress':
        return colors.task.inProgressText;
      case 'completed':
        return colors.task.completedText;
      default:
        return colors.task.todoText;
    }
  };

  const getStatusIcon = () => {
    switch (task.status) {
      case 'completed':
        return 'check-circle';
      case 'inProgress':
        return 'schedule';
      default:
        return 'radio-button-unchecked';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[styles.card, {backgroundColor: getStatusColor()}]}>
        <View style={styles.header}>
          <View style={styles.statusIndicator}>
            <View
              style={[
                styles.statusDot,
                {backgroundColor: getStatusTextColor()},
              ]}
            />
            <Icon
              name={getStatusIcon()}
              size={20}
              color={getStatusTextColor()}
              style={styles.statusIcon}
            />
          </View>
          <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.content}>
          <Text style={styles.title}>{task.title}</Text>
          {task.description && (
            <Text style={styles.description}>{task.description}</Text>
          )}
          <View style={styles.footer}>
            <Text style={styles.date}>{task.date}</Text>
            {task.time && <Text style={styles.time}>{task.time}</Text>}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 18,
    padding: 16,
    minHeight: 109,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    marginRight: 8,
  },
  statusIcon: {
    marginLeft: -23,
  },
  menuButton: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 20,
    width: 5,
  },
  menuDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.black,
    marginVertical: 1,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  description: {
    ...typography.body2,
    color: colors.textTertiary,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  time: {
    ...typography.caption,
    color: colors.textTertiary,
  },
});

export default TaskCard;
