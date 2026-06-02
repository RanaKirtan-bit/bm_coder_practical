import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBFBFA', 
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  backArrow: {
    fontSize: 24,
    color: colors.primary, 
  },

  searchHeaderSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  screenMainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 14,
  },

  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 46,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#666',
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },

  listBodyContainer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.secondary,
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
  },

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  agentImage: {
    width: 54,
    height: 54,
    borderRadius: 6,
    backgroundColor: colors.white,
  },

  metaInfoBlock: {
    flex: 1,
    marginLeft: 14,
  },

  agentName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },

  tagBadge: {
    backgroundColor: '#D1E7DD',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },

  tagBadgeText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
  },

  specificationsBlock: {
    marginVertical: 14,
    gap: 4,
  },

  specText: {
    fontSize: 13,
    color: '#555552',
  },

  cardActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  inquiryBtn: {
    flex: 1,
    backgroundColor: colors.primary, 
    height: 44,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  inquiryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  phoneCallBtn: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: '#C2C2BF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },

  phoneIcon: {
    fontSize: 16,
    color: colors.primary,
  },

  viewProfileLink: {
    alignSelf: 'center',
    marginTop: 14,
    paddingVertical: 4,
  },

  viewProfileLinkText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});