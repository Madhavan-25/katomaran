import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

const HomeScreen = ({navigation}: any) => {
  const [searchText, setSearchText] = useState('');

  const handleCategoryPress = (category: string) => {
    navigation.navigate('Tasks', {category});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={{uri: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-08-05/GtFXpcf0S5.png'}}
        style={styles.backgroundImage}
        resizeMode="cover">
        <LinearGradient
          colors={['rgba(255,255,255,1)', 'rgba(0,0,0,1)']}
          locations={[0, 1]}
          style={styles.overlay}
          start={{x: 1.075, y: -0.057}}
          end={{x: 0.187, y: 1}}>
          
          <Header />
          
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.heroSection}>
              <View style={styles.taskProgress}>
                <TouchableOpacity style={styles.menuIcon}>
                  <Icon name="menu" size={24} color={colors.white} />
                </TouchableOpacity>
                
                <View style={styles.progressContent}>
                  <Text style={styles.progressTitle}>In Progress Task</Text>
                  <View style={styles.upcomingTask}>
                    <Text style={styles.taskNumber}>24</Text>
                    <Text style={styles.upcomingLabel}>Upcoming Task</Text>
                  </View>
                </View>
                
                <View style={styles.profileSection}>
                  <View style={styles.profileCircle}>
                    <Icon name="person" size={24} color={colors.textPrimary} />
                  </View>
                </View>
              </View>
              
              <View style={styles.taskDetails}>
                <Text style={styles.taskTitle}>Complete The TO DO LIST</Text>
                <View style={styles.dateSection}>
                  <Icon name="calendar-today" size={24} color={colors.textPrimary} />
                  <Text style={styles.dateText}>05 AUGUST 2025</Text>
                </View>
              </View>
            </View>
            
            <SearchBar
              value={searchText}
              onChangeText={setSearchText}
              onFilterPress={() => {}}
            />
            
            <View style={styles.categoriesSection}>
              <View style={styles.categoriesGrid}>
                <CategoryCard
                  title="View Calendar"
                  style={styles.categoryCard}
                  onPress={() => navigation.navigate('Calendar')}
                />
                <CategoryCard
                  title="View Completed Task"
                  style={[styles.categoryCard, styles.tallCard]}
                  onPress={() => handleCategoryPress('completed')}
                />
              </View>
              
              <View style={styles.categoriesGrid}>
                <CategoryCard
                  title="Add New Task"
                  style={[styles.categoryCard, styles.tallCard]}
                  onPress={() => navigation.navigate('AddTask')}
                />
                <CategoryCard
                  title="View Today's Task"
                  style={styles.categoryCard}
                  onPress={() => handleCategoryPress('today')}
                />
              </View>
            </View>
          </ScrollView>
        </LinearGradient>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  taskProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  menuIcon: {
    width: 30,
    height: 30,
    backgroundColor: colors.white,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContent: {
    flex: 1,
    marginLeft: 16,
  },
  progressTitle: {
    ...typography.body1,
    color: colors.white,
    marginBottom: 8,
  },
  upcomingTask: {
    alignItems: 'center',
  },
  taskNumber: {
    fontSize: 45,
    fontWeight: '400',
    color: colors.white,
    lineHeight: 65,
  },
  upcomingLabel: {
    ...typography.body1,
    color: colors.white,
  },
  profileSection: {
    alignItems: 'flex-end',
  },
  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskDetails: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    padding: 20,
  },
  taskTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  dateSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    ...typography.body1,
    color: colors.textPrimary,
    marginLeft: 12,
    fontSize: 18,
    lineHeight: 50,
    letterSpacing: 0.54,
  },
  categoriesSection: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  categoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  categoryCard: {
    width: '48%',
    height: 162,
  },
  tallCard: {
    height: 271,
  },
});

export default HomeScreen;
