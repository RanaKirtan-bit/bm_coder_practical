import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  header: {
    padding: 20,
  },

  headerContainer: {
    backgroundColor: colors.secondary, 
    padding: 16,
  },

  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
  },

  logoIcon: {
    fontSize: 28,
  },

  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary, 
  },

  dividerLine: {
    height: 1,
    backgroundColor: colors.border, 
    marginBottom: 16,
  },

  dropdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  selectorGroup: {
    width: '48%',
  },
  
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary, 
    marginBottom: 6,
  },

  mockSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border, 
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: colors.secondary,
  },

  selectorText: {
    fontSize: 14,
    color: colors.black,
  },

  arrowIcon: {
    fontSize: 10,
    color: '#666',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white, 
    borderWidth: 1,
    borderColor: colors.border, 
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  
  searchField: {
    flex: 1,
    fontSize: 14,
    color: colors.black,
  },

  logo: {
    fontSize: 24,
    fontWeight: '700',
  },

  searchInput: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginHorizontal: 15,
    marginBottom: 10,
    marginTop: 15,
    color: colors.primary,
  },

  serviceCard: {
    flex: 1,
    backgroundColor: colors.white,
    margin: 8,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  categoryCard: {
    flex: 1,
    backgroundColor: colors.white,
    margin: 8,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  serviceImage: {
    width: '100%',
    height: 100,
  },

  categoryImage: {
    width: '100%',
    height: 100,
  },

  cardTitle: {
    padding: 10,
    textAlign: 'center',
    fontWeight: '600',
  },

  productCard: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  productImage: {
    width: '100%',
    height: 180,
  },

  productInfo: {
    padding: 15,
  },

  productName: {
    fontSize: 18,
    fontWeight: '700',
  },

  productPrice: {
    color: colors.primary,
    marginTop: 5,
    fontSize: 16,
  },
});
