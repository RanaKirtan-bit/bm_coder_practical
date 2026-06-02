import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary, 
  },

  header: {
    height: 50,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
  },

  backArrow: {
    fontSize: 24,
    color: colors.black,
  },

  scrollBody: {
    padding: 16,
    paddingBottom: 40,
  },

  profileCard: {
    backgroundColor: colors.white, 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },

  imageContainer: {
    position: 'relative',
    marginBottom: 12,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#eee',
  },

  editIcon: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.primary, 
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.white,
  },

  pencilText: {
    fontSize: 11,
    color: colors.white,
  },

  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 8,
  },

  verifiedTag: {
    backgroundColor: '#CEEBE1', 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },

  verifiedText: {
    fontSize: 13,
    color: colors.primary, 
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
  },

  menuBox: {
    backgroundColor: colors.white, 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border, 
    overflow: 'hidden',
    marginBottom: 20,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBg: {
    width: 32,
    height: 32,
    backgroundColor: '#F5F3EC',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  itemText: {
    fontSize: 15,
    color: colors.black,
    fontWeight: '500',
  },

  rightArrow: {
    fontSize: 18,
    color: '#BBBBBB',
  },

  logoutBtn: {
    backgroundColor: '#FEE2E2', 
    borderWidth: 1,
    borderColor: '#FCA5A5',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutText: {
    color: '#DC2626', 
    fontSize: 15,
    fontWeight: 'bold',
  },
});