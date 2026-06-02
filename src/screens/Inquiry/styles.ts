import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
  },

  navbar: {
    height: 50,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
  },

  backArrow: {
    fontSize: 24,
    color: colors.black,
  },

  headerPadding: {
    paddingHorizontal: 16,
  },

  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 6,
  },

  subTitle: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 22,
    marginBottom: 16,
  },

  chipsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  chip: {
    borderWidth: 1,
    borderColor: colors.border, 
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    height: 38,
  },

  chipActive: {
    backgroundColor: colors.primary, 
    borderColor: colors.primary,
  },

  chipText: {
    fontSize: 14,
    color: colors.black,
    fontWeight: '500',
  },

  chipTextActive: {
    color: colors.white,
    fontWeight: '600',
  },

  scrollBody: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    marginBottom: 14,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  cardImage: {
    width: 54,
    height: 54,
    borderRadius: 6,
    backgroundColor: '#EEE',
  },

  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F3EC',
    borderWidth: 1,
    borderColor: colors.border,
  },

  leafIcon: {
    fontSize: 20,
  },

  cardDetails: {
    flex: 1,
    marginLeft: 12,
  },

  idText: {
    fontSize: 11,
    color: '#777777',
    fontWeight: '600',
    marginBottom: 2,
  },

  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 12,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dateText: {
    fontSize: 13,
    color: '#555555',
  },

  detailBtn: {
    paddingVertical: 4,
  },

  detailBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});