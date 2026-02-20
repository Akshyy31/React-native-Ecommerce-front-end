import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface Props {
  visible: boolean;
  selectedMethod: string | null;
  onSelect: (method: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

const PaymentModal = ({
  visible,
  selectedMethod,
  onSelect,
  onConfirm,
  onClose,
}: Props) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Select Payment Method</Text>

          <TouchableOpacity
            style={[
              styles.option,
              selectedMethod === 'cod' && styles.selected,
            ]}
            onPress={() => onSelect('cod')}
          >
            <Text>Cash on Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.option,
              selectedMethod === 'card' && styles.selected,
            ]}
            onPress={() => onSelect('card')}
          >
            <Text>Credit / Debit Card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={onConfirm}
            disabled={!selectedMethod}
          >
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },

  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },

  option: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },

  selected: {
    borderColor: '#7B61FF',
    backgroundColor: '#f3f0ff',
  },

  confirmBtn: {
    backgroundColor: '#7B61FF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },

  cancel: {
    marginTop: 10,
    textAlign: 'center',
    color: 'red',
  },
});
