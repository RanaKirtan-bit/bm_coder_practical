import {StyleSheet} from 'react-native';
import Colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.white,
    flexGrow: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },

  roleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 8,
  },

  roleSelector: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  roleText: {
    fontSize: 15,
    color: Colors.black,
  },

  dropdownIcon: {
    fontSize: 14,
    color: Colors.primary,
  },

  loginContainer: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 30,
  },

  loginText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },

  loginLink: {
    color: Colors.primary,
    fontWeight: '700',
    marginLeft: 5,
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    maxHeight: 300,
    overflow: 'hidden',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  optionItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  optionText: {
    fontSize: 15,
    color: Colors.black,
  },

  selectedOption: {
    backgroundColor: '#EAF7F2',
  },

  selectedOptionText: {
    color: Colors.primary,
    fontWeight: '700',
  },
});