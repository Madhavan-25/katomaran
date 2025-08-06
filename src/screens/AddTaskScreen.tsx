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
import InputField from '../components/InputField';
import Button from '../components/Button';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

const AddTaskScreen = ({navigation}: any) => {
  const [taskName, setTaskName] = useState('Mobile Application design');
  const [description, setDescription] = useState('Prepare SRS and wireframe design of the given page');
  const [date, setDate] = useState('November 01, 2021');
  const [startTime, setStartTime] = useState('9:30 am');
  const [endTime, setEndTime] = useState('3:30 pm');

  const handleCreateTask = () => {
    // Handle task creation
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <Header title="Add Task" />
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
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
            style={styles.descriptionField}
          />
          
          <TouchableOpacity style={styles.attachmentButton}>
            <Icon name="attach-file" size={24} color={colors.primary} />
          </TouchableOpacity>
          
          <InputField
            label="Date"
            value={date}
            onChangeText={setDate}
            placeholder="Select date"
          />
          
          <View style={styles.timeRow}>
            <InputField
              label="Start Time"
              value={startTime}
              onChangeText={setStartTime}
              placeholder="Start time"
              style={styles.timeField}
            />
            
            <InputField
              label="End Time"
              value={endTime}
              onChangeText={setEndTime}
              placeholder="End time"
              style={styles.timeField}
            />
          </View>
          
          <Button
            title="Create Task"
            onPress={handleCreateTask}
            style={styles.createButton}
          />
        </ScrollView>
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
  descriptionField: {
    position: 'relative',
  },
  attachmentButton: {
    position: 'absolute',
    right: 36,
    top: 200,
    zIndex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeField: {
    width: '48%',
  },
  createButton: {
    marginTop: 40,
    width: 218,
    alignSelf: 'center',
  },
});

export default AddTaskScreen;
