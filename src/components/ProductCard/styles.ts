import { StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

export default StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },

  imageWrapper: {
    height: 140,
    backgroundColor: '#EAF5F1',
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },

  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },

  content: {
    padding: 12,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },

  desc: {
    fontSize: 12,
    color: '#666',
    marginVertical: 6,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },

  unit: {
    fontSize: 10,
    color: '#777',
  },

  btn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  btnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
});