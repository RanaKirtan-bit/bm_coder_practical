import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAF8F0',
  },

  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#0D4429',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0D4429',
    marginBottom: 6,
  },

  headerSub: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555555',
    marginBottom: 12,
  },

  filterActionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.white,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },

  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
  },

  listContainer: {
    padding: 16,
    gap: 20,
  },

  productCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.white,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  imageWrapper: {
    width: '100%',
    height: 200,
    backgroundColor: colors.white,
    position: 'relative',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  featuredBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#406353', 
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },

  featuredBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  productDetailsContainer: {
    padding: 16,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  productName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },

  bookmarkButton: {
    padding: 4,
  },

  bookmarkIcon: {
    fontSize: 18,
    color: '#333333',
  },

  tagWrapperRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginBottom: 12,
  },

  metaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },

  metaTextText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#555555',
  },

  productDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: '#666666',
    marginBottom: 14,
  },

  dividerLine: {
    height: 1,
    backgroundColor: '#EAEAEA',
    marginBottom: 14,
  },

  pricingActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceContainer: {
    flexDirection: 'column',
  },

  priceLabel: {
    fontSize: 11,
    color: '#888888',
    fontWeight: '500',
    marginBottom: 2,
  },

  priceValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },

  inquirySubmitButton: {
    borderWidth: 1,
    borderColor: '#406353',
    backgroundColor: colors.white,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },

  inquirySubmitButtonText: {
    color: '#406353',
    fontWeight: '700',
    fontSize: 13,
  },
});