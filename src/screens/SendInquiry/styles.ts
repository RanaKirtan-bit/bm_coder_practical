import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary, 
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  backText: {
    fontSize: 15,
    color: colors.black,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary, 
  },

  scrollBody: {
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 16,
    marginBottom: 8,
  },

  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    marginTop: 8,
  },

  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    height: 44,
    paddingHorizontal: 12,
    fontSize: 14,
    color: colors.black,
  },

  disabledInput: {
    backgroundColor: '#EAEAEA',
    borderRadius: 6,
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 4,
  },

  disabledText: {
    color: '#666',
    fontSize: 14,
  },

  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    height: 44,
    paddingHorizontal: 12,
    marginBottom: 4,
  },

  inputText: {
    fontSize: 14,
    color: colors.black,
  },

  arrow: {
    fontSize: 10,
    color: '#666',
  },

  submitButton: {
    backgroundColor: colors.primary,
    height: 46,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    width: '100%',
  },

  submitButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dropdownMenu: {
    width: '80%',
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingVertical: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  optionText: {
    fontSize: 15,
    color: colors.black,
  },

  successBody: {
    padding: 24,
    alignItems: 'center',
  },

  brand: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 20,
    marginBottom: 40,
  },

  successIconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  checkMark: {
    color: colors.white,
    fontSize: 32,
    fontWeight: 'bold',
  },

  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },

  successMsg: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
  },

  refBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    width: '100%',
    height: 44,
    paddingHorizontal: 16,
    marginBottom: 30,
  },

  refLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'bold',
  },

  refValue: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },

  stepsTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginTop: 10,
    marginBottom: 16,
  },
  
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: 16, 
  },

  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    marginRight: 10,
    width: 18, 
  },

  stepContent: {
    flex: 1,
  },

  stepTextHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 2,
  },

  stepTextDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },

  backHomeButton: {
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },

  backHomeButtonText: {
    color: '#555',
    fontSize: 14,
    fontWeight: 'bold',
  },
});