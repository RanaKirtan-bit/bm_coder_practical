import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary, 
  },
  
  navbar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  backBtn: {
    padding: 4,
  },

  backArrow: {
    fontSize: 24,
    color: colors.primary, 
    fontWeight: '600',
  },

  scrollBody: {
    padding: 16,
    paddingBottom: 100, 
  },

  imageCard: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.white,
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.border, 
  },

  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  verifiedTag: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: '#E6F4F0', 
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },

  mainTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.black,
    marginTop: 20,
  },

  subTitle: {
    fontSize: 15,
    color: '#555555',
    marginTop: 6,
    fontWeight: '500',
  },

  sectionHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.black,
    marginTop: 28,
    marginBottom: 14,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  gridBox: {
    width: '48%', 
    backgroundColor: colors.secondary, 
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 14,
    minHeight: 110,
  },

  icon: {
    fontSize: 18,
    marginBottom: 6,
    color: colors.primary,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    color: '#777777',
    letterSpacing: 0.5,
    marginBottom: 8,
  },

  value: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.black,
  },

  overviewBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    backgroundColor: colors.secondary,
  },

  bodyText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444444',
    textAlign: 'left',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: colors.border,
  },

  submitBtn: {
    backgroundColor: colors.primary,
    height: 48,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  submitBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});