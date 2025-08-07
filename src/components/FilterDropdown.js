import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const FilterDropdown = ({ options = [], placeholder = 'Date | hour...', onSelect }) => {
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);

  const handleSelect = (option) => {
    setSelected(option);
    onSelect(option);
    setVisible(false);
  };

  return (
    <View>
      <View style={{ flexDirection: 'row'}}>
        <TouchableOpacity style={styles.filterBox}>
          <Icon name="sliders" size={22} color="#007aff" style={styles.leftIcon} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.inputBox} onPress={() => setVisible(true)}>
        <Text style={styles.text}>
          {selected ? selected.label : placeholder}
        </Text>
        <Icon name="chevron-down" size={16} color="#007aff" style={styles.rightIcon} />
      </TouchableOpacity>
      </View>

      {/* Modal for dropdown list */}
      <Modal visible={visible} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setVisible(false)}>
          <View style={styles.dropdown}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}
                >
                  <Text>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f1f1',
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    width: '50%',
  },
  filterBox: {
    padding: 2,
    marginRight: 1,
    alignSelf: 'center',
  },
  text: {
    flex: 1,
    color: '#333'
  },
  leftIcon: {
    marginRight: 8
  },
  rightIcon: {
    marginLeft: 8
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 40
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    maxHeight: 250
  },
  option: {
    paddingVertical: 10
  }
});

export default FilterDropdown;
