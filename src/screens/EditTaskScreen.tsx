import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../components/Header';
import InputField from '../components/InputField';
import Button from '../components/Button';
import TaskCard, {Task} from '../components/TaskCard';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

const EditTaskScreen = ({navigation, route}: any) => {
  const {task} = route.params as {task: Task};
  const [showMenu, setShowMenu] = useState(false);
  const [taskName, setTaskName] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');

  const handleSaveTask = () => {
    // Handle task update
    navigation.goBack();
  };

  const handleDeleteTask = () => {
    // Handle task deletion
    setShowMenu(false);
    navigation.goBack();
  };

  const handleEditTask = () => {
    setShowMenu(false);
    // Switch to edit mode or navigate to edit screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <Header title="View Task" />
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <TaskCard
            task={task}
            onMenuPress={() => setShowMenu(true)}
          />
          
          <InputField
            label="Task Name"
            value={taskName}
            onChangeText={setTaskName}
            placeholder="Enter task name"
          />
          
          <InputField
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description"
            multiline
            numberOfLines={4}
          />
          
          <Button
            title="Save Changes"
            onPress={handleSaveTask}
            style={styles.saveButton}
          />
        </ScrollView>
        
        <Modal
          visible={showMenu}
          transparent
          animationType="fade"
          onRequestClose={() => setShowMenu(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowMenu(false)}>
            <View style={styles.menuContainer}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={handleEditTask}>
                <Icon name="edit" size={24} color={colors.warning} />
                <Text style={styles.menuText}>Edit Task</Text>
              </TouchableOpacity>
              
              <View style={styles.menuDivider} />
              
              <TouchableOpacity
                style={styles.menuItem}
                onPress={handleDeleteTask}>
                <Icon name="delete" size={24} color={colors.error} />
                <Text style={styles.menuText}>Delete Task</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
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
    paddingBottom: 100,
  },
  saveButton: {
    marginTop: 40,
    width: 218,
    alignSelf: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    width: 241,
    minHeight: 158,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  menuText: {
    ...typography.h5,
    color: colors.textPrimary,
    marginLeft: 16,
    fontSize: 19,
    lineHeight: 23,
  },
  menuDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
});

export default EditTaskScreen;
