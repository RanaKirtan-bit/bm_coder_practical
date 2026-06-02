import { StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

export default StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  hero: {
    height: 200,
    backgroundColor: Colors.primary,
    position: 'relative',
    padding: 16,
  },

  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: {
    color: 'Colors.white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  heroCenter: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
  },

  heroEmoji: {
    fontSize: 70,
    opacity: 0.3,
  },

  heroBadge: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  heroBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'Colors.primary',
  },

  heroTags: {
    position: 'absolute',
    top: 16,
    right: 16,
    gap: 6,
  },

  tag: {
    backgroundColor: 'gray',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  tagText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '600',
  },

  body: {
    padding: 16,
    gap: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.black,
  },

  inquiryBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  inquiryBtnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },

  cardTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 10,
    letterSpacing: 1,
  },

  row: {
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    color: '#8A8F98',
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
});