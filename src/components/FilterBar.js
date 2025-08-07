import React from 'react';
import { View, StyleSheet } from 'react-native';
import FilterDropdown from './FilterDropdown';

const FilterBar = () => {
  const options = [
    { label: 'Today', value: 'today' },
    { label: 'Tomorrow', value: 'tomorrow' },
    { label: 'This Week', value: 'week' }
  ];

  const handleSelect = (option) => {
    console.log('Selected filter:', option);
  };

  return (
    <View style={styles.container}>
      <FilterDropdown options={options} onSelect={handleSelect} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15
  }
});

export default FilterBar;
