import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

interface CategoryCardProps {
  title: string;
  icon?: any;
  onPress?: () => void;
  style?: any;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  icon,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
      <LinearGradient
        colors={[colors.gradient.start, colors.gradient.middle, colors.gradient.end]}
        style={styles.gradient}
        start={{x: 0.59, y: 0.32}}
        end={{x: 0, y: 1.06}}>
        <View style={styles.content}>
          {icon && <Image source={icon} style={styles.icon} />}
          <Text style={styles.title}>{title}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: colors.accent,
    shadowOffset: {width: 2, height: 3},
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  gradient: {
    padding: 16,
    minHeight: 162,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icon: {
    width: 75,
    height: 75,
    marginBottom: 16,
    resizeMode: 'contain',
  },
  title: {
    ...typography.h5,
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 33,
  },
});

export default CategoryCard;
